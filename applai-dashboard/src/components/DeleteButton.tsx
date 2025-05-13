import { Trash } from "lucide-react"
import { Button } from "@components/ui/button"

interface DeleteButtonProps {
  onClickDelete: () => void
}

export function DeleteButton({ onClickDelete }: DeleteButtonProps) {
  return (
    <Button
      onClick={onClickDelete}
      variant="destructive"
      className="flex items-center gap-2"
    >
      <Trash />
      Delete
    </Button>
  )
}
