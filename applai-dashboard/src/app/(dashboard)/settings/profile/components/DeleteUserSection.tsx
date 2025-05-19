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
import { deleteUserService } from "@services/db/deleteUserService"
import { TriangleAlertIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function DeleteUserSection() {
  const router = useRouter()

  async function handleDelete() {
    try {
      await deleteUserService().then(() => {
        toast.success("User was successfully deleted.")
        router.push("/deleted")
      })
    } catch (error) {
      toast.error("User could not be deleted.")
    }
  }

  return (
    <div className="flex w-full flex-col justify-start gap-4">
      <div className="flex flex-col gap-0.5">
        <h2 className="text-xl font-semibold">Delete Account</h2>
        <p className="text-subtitle text-sm">
          If you no longer wish to use ApplAI, you can permanently delete your
          account, with all it's stored data.
        </p>
      </div>
      <AlertDialog>
        <AlertDialogTrigger className="w-fit" asChild>
          <Button className="w-fit" variant="destructive">
            <TriangleAlertIcon />
            Delete My Account
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Account</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete your ApplAI account and all saved
              Data? This action is irreversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                className="bg-destructive shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 w-fit text-white"
                variant="destructive"
                onClick={handleDelete}
              >
                Delete
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
