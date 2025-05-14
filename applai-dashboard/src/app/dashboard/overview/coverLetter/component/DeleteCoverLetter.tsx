"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@components/ui/button"
import { Trash2 } from "lucide-react"
import { redirect } from "next/navigation"
import { toast } from "sonner"
import { deleteCoverLetterById } from "@services/coverLetterService"

interface DeleteCoverLetterProps {
  coverLetterId: string | undefined
}

export default function DeleteCoverLetter({
  coverLetterId,
}: DeleteCoverLetterProps) {
  const deleteCoverLetter = async () => {
    if (!coverLetterId) return
    const result = await deleteCoverLetterById(coverLetterId)
    if (result === "Cover letter deleted successfully") {
      toast.success(result)
      redirect("/dashboard/overview")
    } else {
      toast.error(result)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger className="w-fit" asChild>
        <Button className="w-fit" variant="destructive">
          <Trash2 />
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Cover Letter</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this cover letter?
            <br />
            This action is irreversible.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              className="bg-destructive shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 w-fit text-white"
              variant="destructive"
              onClick={deleteCoverLetter}
            >
              Delete
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
