"use client"

import { deleteUserService } from "@services/deleteUserService"
import { toast } from "sonner"
import { Button } from "@components/ui/button"

export default function UserDelete() {
  const handleDelete = async () => {
    try {
      await deleteUserService()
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
