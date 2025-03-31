"use client"

import { deleteUserService } from "@services/deleteUserService"
import { toast } from "sonner"
import { Button } from "@components/ui/button"

export default function UserDelete() {
  const handleDelete = async () => {
    try {
      await deleteUserService().then(() => {
        toast.success("User was successfully deleted.")
        setTimeout(() => {
          window.location.reload()
        }, 3000) // 3000 milliseconds = 3 seconds delay
      })
    } catch (error) {
      toast.error("User could not be deleted.")
    }
  }

  return (
    <div className="flex w-full flex-row items-start justify-between">
      <Button variant="primary" className="w-[200px] "  onClick={handleDelete}>
        Delete User
      </Button>
    </div>
  )
}
