"use client"

import React, { useEffect, useState } from "react"
import {
  getAllCoverLetters,
  SimpleCoverLetterResponse,
} from "@services/coverLetterService"
import { toast } from "sonner"
import { Skeleton } from "@components/ui/skeleton"
import { OverviewCard } from "@/app/dashboard/overview/component/OverviewCard"
import { OverviewCardSkeleton } from "./OverviewCardSkeleton"

export function CoverLettersOverview() {
  const [loading, setLoading] = useState(true)
  const [coverLetters, setCoverLetters] = useState<SimpleCoverLetterResponse[]>(
    []
  )

  useEffect(() => {
    async function fetchCoverLetters() {
      try {
        const data = await getAllCoverLetters()
        setCoverLetters(data)
      } catch (error) {
        toast.error("Error fetching cover letters")
      } finally {
        console.log(coverLetters)
        setLoading(false)
      }
    }

    fetchCoverLetters()
  }, [])

  const loadingSkeletons = Array.from({ length: 8 }).map((_, index) => (
    <OverviewCardSkeleton key={`skeleton-${index}`} />
  ))

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loadingSkeletons}
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {coverLetters.map((coverLetter: SimpleCoverLetterResponse, index) => (
        <OverviewCard
          key={"OverviewCard" + index}
          id={coverLetter.id}
          coverLetter={coverLetter.coverLetter}
          title={coverLetter.coverLetterTitle}
          creationDate={coverLetter.creationDate}
        />
      ))}
    </div>
  )
}
