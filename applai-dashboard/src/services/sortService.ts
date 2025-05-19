import { SimpleCoverLetterResponse } from "@services/db/coverLetterService"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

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
