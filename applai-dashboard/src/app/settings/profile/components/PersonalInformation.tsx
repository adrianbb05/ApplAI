"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import { DefaultUserForm, DefaultUserFormSchema } from "@components/ui/userForm"
import { z } from "zod"
import { useUserStore } from "@lib/store"
import { updatePersonalInformation } from "@services/profileSettingsService"

export default function PersonalInformation() {
  const { user, setUser } = useUserStore()

  // FIXME: store is not updated properly after submitting the form
  const onSubmit = async (formData: z.infer<typeof DefaultUserFormSchema>) => {
    setUser({
      information: formData,
      interests: user?.interests || [],
      skills: user?.skills || [],
    })
    if (user) {
      await updatePersonalInformation(user)
    }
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
