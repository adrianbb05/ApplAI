import { SimpleCoverLetterResponse } from "@services/coverLetterService"
import React from "react"
import { redirect } from "next/navigation"
import { removeHtmlTags } from "@services/textFormatService"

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

interface OverviewCardProps {
  id: string
  coverLetter: string
  title: string | null
  creationDate: Date | null
}

function OverviewCard({
  coverLetter,
  title,
  id,
  creationDate,
}: OverviewCardProps) {
  const handleClick = () => {
    redirect(`/dashboard/overview/coverLetter?coverLetterId=${id}`)
  }

  return (
    <div
      onClick={handleClick}
      className="flex h-64 w-64 cursor-pointer flex-col justify-between rounded-md border border-neutral-800 bg-neutral-900 p-4 shadow-sm transition-transform hover:scale-105 hover:shadow-lg"
    >
      <div>
        <h2 className="text-base font-medium text-gray-100">{title}</h2>
        {creationDate && (
          <p className="mt-1 text-xs text-gray-400">
            {new Date(creationDate).toLocaleDateString()}
          </p>
        )}
      </div>
      <p className="mt-3 line-clamp-4 text-sm text-gray-300">
        {removeHtmlTags(coverLetter)}
      </p>
    </div>
  )
}
