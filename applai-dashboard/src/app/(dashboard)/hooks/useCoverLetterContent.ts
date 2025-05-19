import { useEffect, useState } from "react"
import {
  CoverLetterResponse,
  getCoverLetterById,
  SimpleCoverLetterResponse,
} from "@services/db/coverLetterService"

/**
 React hook to fetch and manage the content of a single cover letter by its ID.

 Fetches the cover letter data from the database and manages loading state.

 @param {string | undefined} coverLetterId - The ID of the cover letter to fetch.
 */
export function useCoverLetterContent(coverLetterId: string | undefined) {
  const [content, setContent] = useState<SimpleCoverLetterResponse>()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const generatedCoverLetter: CoverLetterResponse[] | null =
        await getCoverLetterById(coverLetterId)
      if (generatedCoverLetter) {
        const coverLetter = generatedCoverLetter[0]
        setContent({
          coverLetter: coverLetter.coverLetter,
          coverLetterTitle: coverLetter.coverLetterTitle,
          id: coverLetter.id,
          creationDate: coverLetter.creationDate,
        })
      }
      setLoading(false) // Set loading to false only after data is fetched
    }

    fetchData()
  }, [coverLetterId])
  return { content, setContent, loading }
}
