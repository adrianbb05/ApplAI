import { SimpleCoverLetterResponse } from "@services/coverLetterService"


export function filterCoverLetters(
  coverLetters: SimpleCoverLetterResponse[],
  searchTerm: string
) {
  return coverLetters.filter(
    (coverLetter) =>
      (coverLetter.coverLetterTitle?.toLowerCase() ?? "").includes(
        searchTerm.toLowerCase()
      )
  )
}
