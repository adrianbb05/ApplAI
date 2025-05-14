import { Skeleton } from "@/components/ui/skeleton"
import React from "react"

export function OverviewSkeletonGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <OverviewCardSkeleton key={`skeleton-${index}`} />
      ))}
    </div>
  )
}

function OverviewCardSkeleton() {
  return (
    <div className="flex h-64 w-64 flex-col justify-between rounded-md border border-gray-200 bg-gray-200 p-4 shadow-sm">
      <div>
        <Skeleton className="mb-2 h-4 w-3/4 bg-gray-300 opacity-90" />{" "}
        {/* Title */}
        <Skeleton className="h-3 w-1/2 bg-gray-300 opacity-80" />
        {/* Date */}
      </div>
      <div className="mt-3 space-y-2">
        <Skeleton className="h-3 w-full bg-gray-300 opacity-70" />{" "}
        {/* Text line 1 */}
        <Skeleton className="h-3 w-5/6 bg-gray-300 opacity-60" />{" "}
        {/* Text line 2 */}
        <Skeleton className="h-3 w-4/6 bg-gray-300 opacity-50" />{" "}
        {/* Text line 3 */}
      </div>
    </div>
  )
}
