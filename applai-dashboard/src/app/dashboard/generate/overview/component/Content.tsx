"use client"

import { Button } from "@components/ui/button"
import { useEffect, useState } from "react"
import { TextEditor } from "@/app/dashboard/generate/overview/component/TextEditor"
import {
  CoverLetterResponse,
  getCoverLetterById,
  updateCoverLetterById,
} from "@services/coverLetterService"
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
        const coverLetter = generatedCoverLetter[0].generatedDocument.content
        setContent(coverLetter)
      }
      setLoading(false) // Set loading to false only after data is fetched
    }

    fetchData()
  }, [coverLetterId])

  const saveEditedCoverLetter = async () => {
    const update = await updateCoverLetterById(coverLetterId, content)
    if (typeof update === "string") {
      toast.info(update)
    } else {
      toast.success("Cover letter updated successfully")
    }
  }
  const onClick = () => {
    saveEditedCoverLetter().catch(() =>
      toast.error("Error saving the cover letter")
    )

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
            Save
          </Button>
        </div>
      </>
    )
  }
}
