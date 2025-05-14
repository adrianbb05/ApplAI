import { Save } from "lucide-react"
import { Button } from "@components/ui/button"

interface SaveButtonProps {
  onClickSave: () => void
}

export function SaveButton({ onClickSave }: SaveButtonProps) {
  return (
    <Button
      onClick={onClickSave}
      variant={"secondary"}
      className="flex items-center gap-2"
    >
      <Save />
      Save
    </Button>
  )
}
