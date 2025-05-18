"use client"

import { TextEditor } from "@/app/(dashboard)/overview/coverLetter/component/TextEditor"
import { LoadingScreen } from "@components/LoadingScreen"
import { EditableTitle } from "./EditableTitle"
import { ActionButtonsGroup } from "@/app/(dashboard)/overview/coverLetter/component/ActionButtonsGroup"
import { useCoverLetterContent } from "@/app/(dashboard)/hooks/useCoverLetterContent"

type Prop = {
  coverLetterId: string | undefined
}

export function CoverLetterDetails({ coverLetterId }: Prop) {
  const { content, setContent, loading } = useCoverLetterContent(coverLetterId)

  if (loading) {
    return <LoadingScreen textToDisplay="Loading Cover Letter" />
  }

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
        <ActionButtonsGroup coverLetterId={coverLetterId} content={content} />
      </>
    )
  }
}
