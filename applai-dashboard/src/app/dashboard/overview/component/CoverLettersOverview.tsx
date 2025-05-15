"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  getAllCoverLetters,
  SimpleCoverLetterResponse,
} from "@services/coverLetterService"
import { toast } from "sonner"
import {
  ForwardedSearchSortBar,
  SelectItemOption,
  SortOrder,
} from "@components/SeachSortBar"
import { CoverLettersGrid } from "@/app/dashboard/overview/component/CoverLettersGrid"
import { CoverLetterSkeletonGrid } from "@/app/dashboard/overview/component/CoverLetterSkeletonGrid"
import { NoElementsFound } from "@components/NoElementsFound"
import { filterCoverLetterList } from "@services/filterService"
import { sortCoverLetterList } from "@services/sortService"

const sortOptions: SelectItemOption[] = [
  { value: "date-desc", label: "Newest first" },
  { value: "date-asc", label: "Oldest first" },
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
]

/**
 * CoverLettersOverview component displays a list of cover letters with search and sort functionality.
 *
 * The search input uses a forwarded ref (via ForwardedSearchSortBar) to allow React to preserve
 * the input element and its focus state across re-renders. This prevents the input from losing
 * focus when the parent component updates, as long as the ref and component identity remain stable.
 *
 * The `autoFocus` prop in the search input ensures it is focused on initial mount.
 *
 * @returns {JSX.Element} The cover letters overview UI.
 */
export function CoverLettersOverview() {
  const [loading, setLoading] = useState(true)
  const [coverLetters, setCoverLetters] = useState<SimpleCoverLetterResponse[]>(
    []
  )
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState<SortOrder>("date-desc")

  /**
   * Ref for the search input, passed to ForwardedSearchSortBar.
   * This enables focus management and prevents input deselection on re-render.
   */
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    async function fetchCoverLetters() {
      try {
        const data = await getAllCoverLetters()
        setCoverLetters(data)
      } catch (error) {
        toast.error("Error fetching cover letters")
      } finally {
        setLoading(false)
      }
    }

    fetchCoverLetters()
  }, [])

  const filteredAndSorted = useMemo(() => {
    const titles = coverLetters
      .map((coverLetter) => coverLetter.coverLetter)
      .filter((title: string) => title !== null) as string[]
    let filteredCoverLetters = filterCoverLetterList(titles, searchTerm)
    return sortCoverLetterList(sortOrder, filteredCoverLetters)
  }, [coverLetters, searchTerm, sortOrder])

  const content = loading ? (
    <CoverLetterSkeletonGrid />
  ) : filteredAndSorted.length === 0 ? (
    <NoElementsFound
      notFoundElement="cover letter"
      redirectUrl="/dashboard/generate"
    />
  ) : (
    <CoverLettersGrid coverLetters={filteredAndSorted} />
  )

  return (
    <>
      <ForwardedSearchSortBar
        ref={inputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectValue={sortOrder}
        setSelectValue={setSortOrder}
        selectItems={sortOptions}
        selectPlaceholder="Sort by"
      />
      {content}
    </>
  )
}
