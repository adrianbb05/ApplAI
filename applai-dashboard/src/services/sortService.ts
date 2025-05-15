import { SimpleCoverLetterResponse } from "@services/coverLetterService"
import { SampleResponse } from "@/app/dashboard/settings/samples/components/SamplesGrid"

export function sortCoverLetterList(
  sortOrder: string,
  listToSort: SimpleCoverLetterResponse[]
) {
  switch (sortOrder) {
    case "date-asc":
      return [...listToSort].sort(
        (a, b) =>
          (a.creationDate?.valueOf() ?? 0) - (b.creationDate?.valueOf() ?? 0)
      )
    case "date-desc":
      return [...listToSort].sort(
        (a, b) =>
          (b.creationDate?.valueOf() ?? 0) - (a.creationDate?.valueOf() ?? 0)
      )
    case "title-asc":
      return [...listToSort].sort((a, b) =>
        (a.coverLetterTitle ?? "").localeCompare(b.coverLetterTitle ?? "")
      )
    case "title-desc":
      return [...listToSort].sort((a, b) =>
        (b.coverLetterTitle ?? "").localeCompare(a.coverLetterTitle ?? "")
      )
    default:
      return listToSort
  }
}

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
