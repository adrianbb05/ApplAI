"use client"

import { redirect } from "next/navigation"
import { removeHtmlTags } from "@services/textFormatService"

interface OverviewCardProps {
  id: string
  coverLetter: string
  title: string | null
  creationDate: Date | null
}

export function OverviewCard({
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
      className="flex h-64 w-64 cursor-pointer flex-col justify-between rounded-md border border-gray-200 bg-white p-4 shadow-sm transition-transform hover:scale-105 hover:shadow-md"
    >
      <div>
        <h2 className="text-base font-medium text-gray-900">{title}</h2>
        {creationDate && (
          <p className="mt-1 text-xs text-gray-500">
            {new Date(creationDate).toLocaleDateString()}
          </p>
        )}
      </div>
      <p className="mt-3 line-clamp-4 text-sm text-gray-700">
        {removeHtmlTags(coverLetter)}
      </p>
    </div>
  )
}
