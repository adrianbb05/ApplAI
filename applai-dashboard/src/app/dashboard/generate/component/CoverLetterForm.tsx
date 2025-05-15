import { Textarea } from "@components/ui/textarea"
import { Button } from "@components/ui/button"
import { ChangeEvent } from "react"

interface CoverLetterFormProps {
  inputValue: string
  onInputChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
  onSubmit: () => void
  loading: boolean
}

export function CoverLetterForm({
  inputValue,
  onInputChange,
  onSubmit,
  loading,
}: CoverLetterFormProps) {
  return (
    <div className="flex flex-col gap-40">
      <Textarea onChange={onInputChange} value={inputValue} />
      <div className="flex justify-end">
        <Button
          onClick={onSubmit}
          variant="primary"
          disabled={!inputValue || loading}
          className="w-fit"
        >
          {!inputValue ? "Job description missing" : "Generate Cover Letter"}
        </Button>
      </div>
    </div>
  )
}
