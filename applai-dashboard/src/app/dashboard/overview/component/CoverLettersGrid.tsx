import { SimpleCoverLetterResponse } from "@services/coverLetterService"
import { OverviewCard } from "@/app/dashboard/overview/component/OverviewCard"
import React from "react"

export function CoverLettersGrid({
  coverLetters,
}: {
  coverLetters: SimpleCoverLetterResponse[]
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {coverLetters.map((coverLetter, index) => (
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
