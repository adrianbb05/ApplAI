import { OverviewCardSkeleton } from "@/app/dashboard/overview/component/OverviewCardSkeleton"
import React from "react"

export function LoadingSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <OverviewCardSkeleton key={`skeleton-${index}`} />
      ))}
    </div>
  )
}
