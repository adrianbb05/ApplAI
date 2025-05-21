import { SimpleCoverLetterResponse } from "@services/db/coverLetterService"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

/**
 * Sorts a list of cover letters based on the specified sort order.
 *
 * @param sortOrder The order in which to sort the cover letters.
 *                  Supported values: "date-asc", "date-desc", "title-asc", "title-desc".
 * @param listToSort The list of `SimpleCoverLetterResponse` objects to sort.
 * @returns A new list of `SimpleCoverLetterResponse` objects sorted according to the specified order.
 */
export function sortCoverLetterList(
  sortOrder: string,
  listToSort: SimpleCoverLetterResponse[]
) {
  switch (sortOrder) {
    case "date-asc":
      return [...listToSort].sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterA.creationDate?.valueOf() ?? 0) -
          (coverLetterB.creationDate?.valueOf() ?? 0)
      )
    case "date-desc":
      return [...listToSort].sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterB.creationDate?.valueOf() ?? 0) -
          (coverLetterA.creationDate?.valueOf() ?? 0)
      )
    case "title-asc":
      return [...listToSort].sort((coverLetterA, coverLetterB) =>
        (coverLetterA.coverLetterTitle ?? "").localeCompare(
          coverLetterB.coverLetterTitle ?? ""
        )
      )
    case "title-desc":
      return [...listToSort].sort((coverLetterA, coverLetterB) =>
        (coverLetterB.coverLetterTitle ?? "").localeCompare(
          coverLetterA.coverLetterTitle ?? ""
        )
      )
    default:
      return listToSort
  }
}

/**
 * Sorts a list of samples based on the specified sort order.
 *
 * @param sortOrder The order in which to sort the samples.
 *                  Supported values: "title-asc", "title-desc".
 * @param listToSort The list of `SampleResponse` objects to sort.
 * @returns A new list of `SampleResponse` objects sorted according to the specified order.
 */
export function sortSampleList(
  sortOrder: string,
  listToSort: SampleResponse[]
) {
  switch (sortOrder) {
    case "title-asc":
      return [...listToSort].sort((sampleA, sampleB) =>
        (sampleA.sampleTitle ?? "").localeCompare(sampleB.sampleTitle ?? "")
      )
    case "title-desc":
      return [...listToSort].sort((sampleA, sampleB) =>
        (sampleB.sampleTitle ?? "").localeCompare(sampleA.sampleTitle ?? "")
      )
    default:
      return listToSort
  }
}
