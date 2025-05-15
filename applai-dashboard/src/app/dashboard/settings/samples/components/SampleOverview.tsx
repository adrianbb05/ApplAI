"use client"

import { CoverLetterSkeletonGrid } from "@/app/dashboard/overview/component/CoverLetterSkeletonGrid"
import {
  ForwardedSearchSortBar,
  SelectItemOption,
  SortOrder,
} from "@components/SeachSortBar"
import React, { useEffect, useMemo, useRef, useState } from "react"
import { deleteSampleById, getSamples } from "@services/sampleService"
import { NoElementsFound } from "@components/NoElementsFound"
import { filterSampleList } from "@services/filterService"
import { sortSampleList } from "@services/sortService"
import {
  SampleResponse,
  SamplesGrid,
} from "@/app/dashboard/settings/samples/components/SamplesGrid"
import { toast } from "sonner"

const sortOptions: SelectItemOption[] = [
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
]

export function SampleOverview() {
  const [loading, setLoading] = useState(true)
  const [samples, setSamples] = useState<SampleResponse[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortOrder, setSortOrder] = useState<SortOrder>("title-asc")
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchSamples()
  }, [])

  const fetchSamples = async () => {
    setLoading(true)
    const data = await getSamples()
    setSamples(data)
    setLoading(false)
  }

  const deleteSample = (sampleId: number) => {
    if (!sampleId) {
      return
    }
    deleteSampleById(sampleId)
      .then((res) => {
        if (res.success) {
          toast.success(res.message)
        } else {
          toast.error(res.message)
        }
      })
      .catch(() => toast.error("Error deleting sample"))
      .finally(() => {
        fetchSamples()
      })
  }

  const filteredAndSorted = useMemo(() => {
    let filteredSamples = filterSampleList(samples, searchTerm)
    return sortSampleList(sortOrder, filteredSamples)
  }, [samples, searchTerm, sortOrder])

  const content = loading ? (
    <CoverLetterSkeletonGrid />
  ) : filteredAndSorted.length === 0 ? (
    <NoElementsFound
      notFoundElement="sample"
      redirectUrl="/dashboard/samples"
    />
  ) : (
    <SamplesGrid samples={filteredAndSorted} deleteSample={deleteSample} />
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
