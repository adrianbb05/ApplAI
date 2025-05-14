"use client"

import React, { useEffect, useState, useMemo } from "react"
import {
  getAllCoverLetters,
  SimpleCoverLetterResponse,
} from "@services/coverLetterService"
import { toast } from "sonner"
import { SearchSortBar, SortOrder } from "./SeachSortBar"
import { EmptyState } from "@/app/dashboard/overview/component/EmptyState"
import { CoverLettersGrid } from "@/app/dashboard/overview/component/CoverLettersGrid"
import { LoadingSkeletonGrid } from "@/app/dashboard/overview/component/LoadingSkeletonGrid"

export function CoverLettersOverview() {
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
      } catch (error) {
        toast.error("Error fetching cover letters")
      } finally {
        setLoading(false)
      }
    }

    fetchCoverLetters()
  }, [])

  const filteredAndSorted = useMemo(() => {
    let filtered = coverLetters.filter(
      (cl) =>
        (cl.coverLetterTitle?.toLowerCase() ?? "").includes(
          searchTerm.toLowerCase()
        ) ||
        (cl.coverLetter?.toLowerCase() ?? "").includes(searchTerm.toLowerCase())
    )
    switch (sortOrder) {
      case "date-asc":
        filtered = filtered.sort(
          (a, b) =>
            (a.creationDate?.valueOf() ?? 0) - (b.creationDate?.valueOf() ?? 0)
        )
        break
      case "date-desc":
        filtered = filtered.sort(
          (a, b) =>
            (b.creationDate?.valueOf() ?? 0) - (a.creationDate?.valueOf() ?? 0)
        )
        break
      case "title-asc":
        filtered = filtered.sort((a, b) =>
          (a.coverLetterTitle ?? "").localeCompare(b.coverLetterTitle ?? "")
        )
        break
      case "title-desc":
        filtered = filtered.sort((a, b) =>
          (b.coverLetterTitle ?? "").localeCompare(a.coverLetterTitle ?? "")
        )
        break
    }
    return filtered
  }, [coverLetters, searchTerm, sortOrder])

  if (loading) {
    return (
      <>
        <SearchSortBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />
        <LoadingSkeletonGrid />
      </>
    )
  }

  if (filteredAndSorted.length === 0) {
    return (
      <EmptyState
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
    )
  }

  return (
    <>
      <SearchSortBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      <CoverLettersGrid coverLetters={filteredAndSorted} />
    </>
  )
}
