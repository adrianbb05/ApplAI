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
import { toast } from "sonner"
import { deleteSampleById } from "@/services/sampleService"

interface DeleteSampleProps {
  sampleId: number | undefined
}

export default function DeleteSample({ sampleId }: DeleteSampleProps) {
  const deleteSample = () => {
    if (!sampleId) {
      return
    }
    deleteSampleById(sampleId)
      .then((res) => {
        if (res.success) {
          toast.success(res.message)
        } else {
          toast.error(res.message)
        }
      })
      .catch(() => toast.error("Error deleting sample"))
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger className="w-fit" asChild>
        <Button className="w-fit" variant="destructive">
          <Trash2 />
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
              onClick={deleteSample}
            >
              Delete
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
