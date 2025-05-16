"use client"

import { CoverLetterSkeletonGrid } from "@/app/dashboard/overview/component/CoverLetterSkeletonGrid"
import {
  ForwardedSearchSortBar,
  SelectItemOption,
} from "@components/SeachSortBar"
import React, { useRef } from "react"
import { NoElementsFound } from "@components/NoElementsFound"
import { SamplesGrid } from "@/app/dashboard/settings/samples/components/SamplesGrid"
import { useSamplesList } from "@/app/dashboard/hooks/useSamplesList"

const sortOptions: SelectItemOption[] = [
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
]

export function SampleOverview() {
  const {
    loading,
    filteredAndSortedSamples,
    searchTerm,
    setSearchTerm,
    sortOrder,
    setSortOrder,
    deleteSample
  } = useSamplesList()
  const inputRef = useRef<HTMLInputElement>(null)

  const content = loading ? (
    <CoverLetterSkeletonGrid />
  ) : filteredAndSortedSamples.length === 0 ? (
    <NoElementsFound
      notFoundElement="sample"
      redirectUrl="/dashboard/samples"
    />
  ) : (
    <SamplesGrid samples={filteredAndSortedSamples} deleteSample={deleteSample} />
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
