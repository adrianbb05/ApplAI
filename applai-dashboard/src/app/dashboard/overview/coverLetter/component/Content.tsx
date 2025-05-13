"use client"

import { useEffect, useState } from "react"
import { TextEditor } from "@/app/dashboard/overview/coverLetter/component/TextEditor"
import {
  CoverLetterResponse,
  deleteCoverLetterById,
  getCoverLetterById,
  SimpleCoverLetterResponse,
  updateCoverLetterById,
} from "@services/coverLetterService"
import { LoadingScreen } from "@components/LoadingScreen"
import { toast } from "sonner"
import { SecondTitle } from "@components/SecondTitle"
import { convertNewlinesToBreaks } from "@services/textFormatService"
import { SaveButton } from "@components/SaveButton"
import { DeleteButton } from "@components/DeleteButton"
import { redirect } from "next/navigation"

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
    const update = await updateCoverLetterById(coverLetterId, formattedContent)
    if (typeof update === "string") {
      toast.info(update)
    } else {
      toast.success("Cover letter updated successfully")
    }
  }

  const onClickSave = () => {
    saveEditedCoverLetter().catch(() => {
      toast.error("Error saving the cover letter")
    })
  }

  const deleteCoverLetter = async () => {
    if (!coverLetterId) return
    const result = await deleteCoverLetterById(coverLetterId)
    if (result === "Cover letter deleted successfully") {
      toast.success(result)
      // Redirect or update UI after deletion
      redirect("/dashboard/overview")
    } else {
      toast.error(result)
    }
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
        <div className="flex justify-end gap-5">
          <DeleteButton onClickDelete={deleteCoverLetter} />
          <SaveButton onClickSave={onClickSave} />
        </div>
      </>
    )
  }
}
