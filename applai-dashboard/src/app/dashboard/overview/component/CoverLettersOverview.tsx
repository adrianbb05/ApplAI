"use client"

import React, { useRef } from "react"
import { CoverLettersGrid } from "@/app/dashboard/overview/component/CoverLettersGrid"
import { CoverLetterSkeletonGrid } from "@/app/dashboard/overview/component/CoverLetterSkeletonGrid"
import { NoElementsFound } from "@components/NoElementsFound"
import { useCoverLettersList } from "@/app/dashboard/hooks/useCoverLettersList"
import { CoverLetterSearchSortBar } from "@/app/dashboard/overview/component/CoverLetterSearchSortBar"

export function CoverLettersOverview() {
  const {
    loading,
    filteredAndSortedCoverLetters,
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
  } = useCoverLettersList()

  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <CoverLetterSearchSortBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        inputRef={inputRef}
      />
      {loading ? (
        <CoverLetterSkeletonGrid />
      ) : filteredAndSortedCoverLetters.length === 0 ? (
        <NoElementsFound
          notFoundElement="cover letter"
          redirectUrl="/dashboard/generate"
        />
      ) : (
        <CoverLettersGrid coverLetters={filteredAndSortedCoverLetters} />
      )}
    </>
  )
}
