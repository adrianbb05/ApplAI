import { SimpleCoverLetterResponse } from "@services/db/coverLetterService"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

/**
 * Filters a list of cover letters based on a search term.
 *
 * @param toFilter The list of `SimpleCoverLetterResponse` objects to filter.
 * @param searchTerm The search term used to filter the cover letter titles.
 * @returns A filtered list of `SimpleCoverLetterResponse` objects whose titles include the search term (case-insensitive).
 */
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

/**
 * Filters a list of samples based on a search term.
 *
 * @param toFilter The list of `SampleResponse` objects to filter.
 * @param searchTerm The search term used to filter the sample titles.
 * @returns A filtered list of `SampleResponse` objects whose titles include the search term (case-insensitive).
 */
export function filterSampleList(
  toFilter: SampleResponse[],
  searchTerm: string
) {
  return toFilter.filter((sample) =>
    (sample.sampleTitle?.toLowerCase() ?? "").includes(searchTerm.toLowerCase())
  )
}
