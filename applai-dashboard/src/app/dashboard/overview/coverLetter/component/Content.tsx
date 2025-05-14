"use client"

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
import { SaveButton } from "@components/SaveButton"
import DeleteCoverLetter from "@/app/dashboard/overview/coverLetter/component/DeleteCoverLetter"
import { EditableTitle } from "./EditableTitle"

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
    const update = await updateCoverLetterById(
      coverLetterId,
      content?.coverLetter,
      content?.coverLetterTitle
    )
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

  if (loading) {
    return <LoadingScreen textToDisplay="Loading Cover Letter" />
  }

  // TODO: Make second title editable
  if (content) {
    return (
      <>
        <EditableTitle
          value={content?.coverLetterTitle}
          onChange={(newTitle) =>
            setContent({ ...content, coverLetterTitle: newTitle })
          }
        />
        <TextEditor content={content} setContentAction={setContent} />
        <div className="flex justify-end gap-5">
          <DeleteCoverLetter coverLetterId={coverLetterId} />
          <SaveButton onClickSave={onClickSave} />
        </div>
      </>
    )
  }
}
