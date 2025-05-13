"use client"

import { Button } from "@components/ui/button"
import { useEffect, useState } from "react"
import { TextEditor } from "@/app/dashboard/overview/coverLetter/component/TextEditor"
import {
  CoverLetterResponse,
  getCoverLetterById,
  SimpleCoverLetterResponse,
  updateCoverLetterById,
} from "@services/coverLetterService"
import { LoadingScreen } from "@components/LoadingScreen"
import { toast } from "sonner"
import { SecondTitle } from "@components/SecondTitle"
import { convertNewlinesToBreaks } from "@services/textFormatService";

type Prop = {
  coverLetterId: string | undefined
}

export function Content({ coverLetterId }: Prop) {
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

  const saveEditedCoverLetter = async () => {
    const formattedContent = convertNewlinesToBreaks(content?.coverLetter) // Convert \n to <br> for saving
    const update = await updateCoverLetterById(
      coverLetterId,
      formattedContent
    )
    if (typeof update === "string") {
      toast.info(update)
    } else {
      toast.success("Cover letter updated successfully")
    }
  }

  const onClick = () => {
    saveEditedCoverLetter().catch(() => {
      toast.error("Error saving the cover letter")
    })
  }

  if (loading) {
    return <LoadingScreen textToDisplay="Loading Cover Letter" />
  }

  // TODO: Make second title editable
  if (content) {
    return (
      <>
        <SecondTitle>{content.coverLetterTitle}</SecondTitle>
        <TextEditor content={content} setContentAction={setContent} />
        <div className="flex justify-end">
          <Button onClick={onClick} variant={"secondary"}>
            Save
          </Button>
        </div>
      </>
    )
  }
}
