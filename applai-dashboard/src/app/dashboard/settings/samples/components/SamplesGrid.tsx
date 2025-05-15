import React from "react"
import DeleteSample from "./DeleteSample"

export interface SampleResponse {
  id: number
  sample: string
  sampleTitle: string | null
}

export function SamplesGrid({ samples }: { samples: SampleResponse[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {samples.map((sample, index) => (
        <SampleOverviewCard
          key={"SampleOverviewCard" + index}
          id={sample.id}
          sample={sample.sample}
          sampleTitle={sample.sampleTitle}
        />
      ))}
    </div>
  )
}

function SampleOverviewCard({ sample, sampleTitle, id }: SampleResponse) {
  return (
    <div className="relative flex h-64 w-64 cursor-pointer flex-col justify-between rounded-md border border-neutral-800 bg-neutral-900 p-4 shadow-sm transition-transform hover:scale-105 hover:shadow-lg">
      <div className="absolute right-2 top-2 z-10">
        <DeleteSample sampleId={id} />
      </div>
      <div>
        <h2 className="text-base font-medium text-gray-100">{sampleTitle}</h2>
      </div>
      <p className="mt-3 overflow-hidden text-ellipsis whitespace-pre-line break-words text-sm text-gray-300">
        {sample}
      </p>
    </div>
  )
}
