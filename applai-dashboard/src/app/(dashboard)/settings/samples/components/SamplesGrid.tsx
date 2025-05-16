import React from "react"
import DeleteSample from "./DeleteSample"

export interface SampleResponse {
  id: number
  sample: string
  sampleTitle: string | null
}

interface SamplesGridProps {
  samples: SampleResponse[]
  deleteSample: (sampleId: number) => void
}

export function SamplesGrid(props: SamplesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {props.samples.map((sampleResponse, index) => (
        <SampleOverviewCard
          key={"SampleOverviewCard" + index}
          sampleResponse={sampleResponse}
          deleteSample={props.deleteSample}
        />
      ))}
    </div>
  )
}

interface SampleOverviewCard {
  sampleResponse: SampleResponse
  deleteSample: (sampleId: number) => void
}

function SampleOverviewCard(props: SampleOverviewCard) {
  const sampleResponse = props.sampleResponse
  return (
    <div className="relative flex h-64 w-64 cursor-pointer flex-col justify-between rounded-md border border-neutral-800 bg-neutral-900 p-4 shadow-sm transition-transform hover:scale-105 hover:shadow-lg">
      <div className="absolute right-2 top-2 z-10">
        <DeleteSample
          sampleId={sampleResponse.id}
          deleteSample={props.deleteSample}
        />
      </div>
      <div>
        <h2 className="text-base font-medium text-gray-100">
          {sampleResponse.sampleTitle}
        </h2>
      </div>
      <p className="mt-3 overflow-hidden text-ellipsis whitespace-pre-line break-words text-sm text-gray-300">
        {sampleResponse.sample}
      </p>
    </div>
  )
}
