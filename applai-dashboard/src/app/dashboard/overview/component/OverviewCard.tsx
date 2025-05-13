"use client"

import { redirect } from "next/navigation"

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
      className="flex h-64 w-64 cursor-pointer rounded-md flex-col justify-between border border-gray-200 bg-white p-4 shadow-sm transition-transform hover:scale-105 hover:shadow-md"
    >
      <div>
        <h2 className="text-base font-medium text-gray-900">{title}</h2>
        {creationDate && (
          <p className="text-xs text-gray-500 mt-1">
            {new Date(creationDate).toLocaleDateString()}
          </p>
        )}
      </div>
      <p className="mt-3 text-sm text-gray-700 line-clamp-4">{coverLetter}</p>
    </div>
  )
}
