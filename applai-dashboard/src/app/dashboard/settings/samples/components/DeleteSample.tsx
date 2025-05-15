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

interface DeleteSampleProps {
  sampleId: number
  deleteSample: (sampleId: number) => void
}

export default function DeleteSample({
  sampleId,
  deleteSample,
}: DeleteSampleProps) {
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
              onClick={() => deleteSample(sampleId)}
            >
              Delete
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
