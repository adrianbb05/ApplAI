"use client"

import { GeneratedCoverLetter } from "@/app/dashboard/generate/overview/component/GeneratedCoverLetter"
import { Button } from "@components/ui/button"
import { useEffect, useState } from "react"
import { TextEditor } from "@/app/dashboard/generate/overview/component/TextEditor"
import {
  CoverLetterResponse,
  getCoverLetterById,
} from "@services/documentGenerationService"

type Prop = {
  coverLetterId: string | undefined
}

export function Content({ coverLetterId }: Prop) {
  const [editCoverLetter, setEditCoverLetter] = useState(false)
  const [content, setContent] = useState("")

  useEffect(() => {
    generatedDocumentResponse()
  }, [])

  const generatedDocumentResponse: any = async () => {
    const generatedCoverLetter: CoverLetterResponse[] =
      await getCoverLetterById(coverLetterId)
    setContent(generatedCoverLetter[0].generatedDocument.content)
  }

  const onClick = () => {
    setEditCoverLetter(!editCoverLetter)
  }

  if (editCoverLetter) {
    return (
      <>
        <TextEditor content={content} setContent={setContent}/>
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
