import { CopyButton } from "@components/CopyButton"
import { htmlBrToNewline } from "@services/textFormatService"
import { SaveButton } from "@components/SaveButton"
import DeleteCoverLetter from "@/app/(dashboard)/overview/coverLetter/component/DeleteCoverLetter"
import {
  SimpleCoverLetterResponse,
  updateCoverLetterById,
} from "@services/db/coverLetterService"
import { toast } from "sonner"

interface ActionButtonsGroupProps {
  coverLetterId: string | undefined
  content: SimpleCoverLetterResponse
}

export function ActionButtonsGroup({
  coverLetterId,
  content,
}: ActionButtonsGroupProps) {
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

  return (
    <div className="flex justify-end gap-5">
      <CopyButton
        textToCopy={htmlBrToNewline(content.coverLetter)}
        className="h-14"
      />
      <SaveButton onClickSave={onClickSave} />
      <DeleteCoverLetter coverLetterId={coverLetterId} />
    </div>
  )
}
