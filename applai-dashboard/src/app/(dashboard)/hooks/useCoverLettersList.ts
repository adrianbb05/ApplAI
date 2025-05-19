import { useEffect, useMemo, useState } from "react"
import {
  getAllCoverLetters,
  SimpleCoverLetterResponse,
} from "@services/db/coverLetterService"
import { toast } from "sonner"
import { filterCoverLetterList } from "@services/filterService"
import { sortCoverLetterList } from "@services/sortService"
import { SortOrder } from "@components/SeachSortBar"

interface CoverLetterListResponse {
  loading: boolean
  filteredAndSortedCoverLetters: SimpleCoverLetterResponse[]
  searchTerm: string
  setSearchTerm: (term: string) => void
  sortOrder: SortOrder
  setSortOrder: (order: SortOrder) => void
}

/**
 * Custom React hook to fetch, filter, and sort a list of cover letters.
 *
 * Handles loading state, search term, and sort order.
 * Returns the filtered and sorted cover letters along with state setters.
 *
 * @returns CoverLetterListResponse
 */
export function useCoverLettersList(): CoverLetterListResponse {
  const [loading, setLoading] = useState(true)
  const [coverLetters, setCoverLetters] = useState<SimpleCoverLetterResponse[]>(
    []
  )
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState<SortOrder>("date-desc")

  useEffect(() => {
    async function fetchCoverLetters() {
      try {
        const data = await getAllCoverLetters()
        setCoverLetters(data)
      } catch {
        toast.error("Error fetching cover letters")
      } finally {
        setLoading(false)
      }
    }
    fetchCoverLetters()
  }, [])

  const filteredAndSortedCoverLetters = useMemo(() => {
    let filtered = filterCoverLetterList(coverLetters, searchTerm)
    return sortCoverLetterList(sortOrder, filtered)
  }, [coverLetters, searchTerm, sortOrder])

  return {
    loading,
    filteredAndSortedCoverLetters,
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
  }
}
