import { SimpleCoverLetterResponse } from "@services/coverLetterService"

export function sortCoverLetters(
  sortOrder: string,
  filteredCoverLetters: SimpleCoverLetterResponse[],
) {
  switch (sortOrder) {
    case "date-asc":
      filteredCoverLetters = filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterA.creationDate?.valueOf() ?? 0) -
          (coverLetterB.creationDate?.valueOf() ?? 0)
      )
      break
    case "date-desc":
      filteredCoverLetters = filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterB.creationDate?.valueOf() ?? 0) -
          (coverLetterA.creationDate?.valueOf() ?? 0)
      )
      break
    case "title-asc":
      filteredCoverLetters = filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterA.coverLetterTitle ?? "").localeCompare(
            coverLetterB.coverLetterTitle ?? ""
          )
      )
      break
    case "title-desc":
      filteredCoverLetters = filteredCoverLetters.sort(
        (coverLetterA, coverLetterB) =>
          (coverLetterB.coverLetterTitle ?? "").localeCompare(
            coverLetterA.coverLetterTitle ?? ""
          )
      )
      break
  }
}