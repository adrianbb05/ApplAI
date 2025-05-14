"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  getAllCoverLetters,
  SimpleCoverLetterResponse,
} from "@services/coverLetterService"
import { toast } from "sonner"
import { ForwardedSearchSortBar, SortOrder } from "./SeachSortBar"
import { CoverLettersGrid } from "@/app/dashboard/overview/component/CoverLettersGrid"
import { LoadingSkeletonGrid } from "@/app/dashboard/overview/component/LoadingSkeletonGrid"
import { NoCoverLettersFound } from "@/app/dashboard/overview/component/NoCoverLettersFound"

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

  let content
  if (loading) {
    content = <LoadingSkeletonGrid />
  } else if (filteredAndSorted.length === 0) {
    content = <NoCoverLettersFound />
  } else {
    content = <CoverLettersGrid coverLetters={filteredAndSorted} />
  }

  return (
    <>
      <ForwardedSearchSortBar
        ref={inputRef}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />
      {content}
    </>
  )
}
