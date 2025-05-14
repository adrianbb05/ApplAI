import { SimpleCoverLetterResponse } from "@services/coverLetterService"

export function sortCoverLetters(
  sortOrder: string,
  filteredCoverLetters: SimpleCoverLetterResponse[]
) {
  switch (sortOrder) {
    case "date-asc":
      return filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterA.creationDate?.valueOf() ?? 0) -
          (coverLetterB.creationDate?.valueOf() ?? 0)
      )
    case "date-desc":
      return filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterB.creationDate?.valueOf() ?? 0) -
          (coverLetterA.creationDate?.valueOf() ?? 0)
      )
    case "title-asc":
      return filteredCoverLetters.sort((coverLetterA, coverLetterB) =>
        (coverLetterA.coverLetterTitle ?? "").localeCompare(
          coverLetterB.coverLetterTitle ?? ""
        )
      )
    case "title-desc":
      return filteredCoverLetters.sort((coverLetterA, coverLetterB) =>
        (coverLetterB.coverLetterTitle ?? "").localeCompare(
          coverLetterA.coverLetterTitle ?? ""
        )
      )
    default:
      return filteredCoverLetters
  }
}
