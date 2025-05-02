"use client"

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
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const generatedCoverLetter: CoverLetterResponse[] | null =
        await getCoverLetterById(coverLetterId)
      if (generatedCoverLetter) {
        const contentJSON = generatedCoverLetter[0].generatedDocument.content
        setContent(contentJSON)
      }
      setLoading(false) // Set loading to false only after data is fetched
    }

    fetchData()
  }, [coverLetterId])

  const saveEditedCoverLetter = async () => {
    await updateCoverLetterById(coverLetterId, content)
  }

  const onClick = () => {
    saveEditedCoverLetter()
      .then(() => toast.success("Cover Letter updated successfully"))
      .catch(() => toast.error("Cover Letter updated failed"))
  }

  if (loading) {
    return <LoadingScreen textToDisplay="Loading Cover Letter" />
  }

  if (content) {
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
}
