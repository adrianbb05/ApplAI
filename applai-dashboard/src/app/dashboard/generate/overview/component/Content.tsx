"use client"

import { GeneratedCoverLetter } from "@/app/dashboard/generate/overview/component/GeneratedCoverLetter"
import { Button } from "@components/ui/button"
import { useEffect, useState } from "react"
import { TextEditor } from "@/app/dashboard/generate/overview/component/TextEditor"
import {
  CoverLetterResponse,
  getCoverLetterById,
  updateCoverLetterById,
} from "@services/documentGenerationService"
import { LoadingScreen } from "@components/LoadingScreen"
import { toast } from "sonner"

type Prop = {
  coverLetterId: string | undefined
}

export function Content({ coverLetterId }: Prop) {
  const [editCoverLetter, setEditCoverLetter] = useState(false)
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generatedDocumentResponse()
    setLoading(false)
  }, [])

  const generatedDocumentResponse: any = async () => {
    const generatedCoverLetter: CoverLetterResponse[] | null =
      await getCoverLetterById(coverLetterId)
    console.log(generatedCoverLetter)
    if (generatedCoverLetter) {
      setContent(generatedCoverLetter[0].generatedDocument)
    }
  }
  const saveEditedCoverLetter = async () => {
    await updateCoverLetterById(coverLetterId, content)
  }

  const onClick = () => {
    setEditCoverLetter(!editCoverLetter)
    if (editCoverLetter) {
      saveEditedCoverLetter().then(() =>
        toast.success("Cover Letter updated successfully")
      )
    }
  }

  if (loading) {
    return <LoadingScreen textToDisplay="Loading Cover Letter" />
  }

  if (editCoverLetter) {
    return (
      <>
        <TextEditor content={content} setContentAction={setContent} />
        <div className="flex justify-end">
          <Button onClick={onClick} variant={"secondary"}>
            Confirm
          </Button>
        </div>
      </>
    )
  }

  return (
    <>
      <GeneratedCoverLetter content={content} />
      <div className="flex justify-end">
        <Button onClick={onClick} variant={"secondary"}>
          Edit
        </Button>
      </div>
    </>
  )
}
