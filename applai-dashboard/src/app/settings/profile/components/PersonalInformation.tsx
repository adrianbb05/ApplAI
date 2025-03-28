"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import { DefaultUserForm, DefaultUserFormSchema } from "@components/ui/userForm"
import { z } from "zod"
import { useUserStore } from "@lib/store"

export default function PersonalInformation() {
  const { user, setUser } = useUserStore()

  const onSubmit = (formData: z.infer<typeof DefaultUserFormSchema>) => {
    setUser({
      information: formData,
    })
  }

  return (
    <div>
      <Header title={"Update Personal Information"}>
        Update the User Information
      </Header>
      <DefaultUserForm onSubmit={onSubmit} user={user} buttonText={"Submit"} />
    </div>
  )
}
