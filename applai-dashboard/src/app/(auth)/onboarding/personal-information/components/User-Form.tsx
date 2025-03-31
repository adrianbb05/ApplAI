"use client"

import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { z } from "zod"
import {
  DefaultUserForm,
  DefaultUserFormSchema,
} from "@components/user-data/DefaultUserForm"
import { Button } from "@components/ui/button"

export default function UserForm() {
  const { user, setUser } = useUserStore()
  const router = useRouter()

  function onSubmit(formData: z.infer<typeof DefaultUserFormSchema>) {
    setUser({
      information: formData,
      skills: user?.skills || [],
      interests: user?.interests || [],
    })
    router.push("/onboarding/skills")
  }

  return (
    <>
      <DefaultUserForm onSubmit={onSubmit} user={user} />
      <Button type="submit" variant="primary">
        {"Next"}
      </Button>
    </>
  )
}
