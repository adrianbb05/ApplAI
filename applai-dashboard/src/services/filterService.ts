import { SimpleCoverLetterResponse } from "@services/db/coverLetterService"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

export function filterCoverLetterList(
  toFilter: SimpleCoverLetterResponse[],
  searchTerm: string
) {
  return toFilter.filter((coverLetter) =>
    (coverLetter.coverLetterTitle?.toLowerCase() ?? "").includes(
      searchTerm.toLowerCase()
    )
  )
}

export function filterSampleList(
  toFilter: SampleResponse[],
  searchTerm: string
) {
  return toFilter.filter((sample) =>
    (sample.sampleTitle?.toLowerCase() ?? "").includes(searchTerm.toLowerCase())
  )
}
