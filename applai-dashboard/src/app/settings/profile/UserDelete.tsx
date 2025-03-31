"use client"

import { Button } from "@components/ui/button"
import { deleteUserService } from "@services/deleteUserService"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function UserDelete() {
  const router = useRouter()

  const handleDelete = async () => {
    try {
      await deleteUserService().then(() => {
        toast.success("User was successfully deleted.")
        router.push("/login")
      })
    } catch (error) {
      toast.error("User could not be deleted.")
    }
  }

  return (
    <div className="flex w-full flex-row items-start justify-between">
      <Button variant="primary" className="w-[200px]" onClick={handleDelete}>
        Delete User
      </Button>
    </div>
  )
}
