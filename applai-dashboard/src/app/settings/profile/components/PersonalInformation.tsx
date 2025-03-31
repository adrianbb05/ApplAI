"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import {
  DefaultUserForm,
  DefaultUserFormSchema,
} from "@components/user-data/DefaultUserForm"
import { z } from "zod"
import { ProfileSettingsProps } from "@/app/settings/profile/components/ProfileSettings"

export default function PersonalInformation({
  user,
  setUser,
}: ProfileSettingsProps) {
  const onSubmit = async (formData: z.infer<typeof DefaultUserFormSchema>) => {
    setUser({
      information: formData,
      interests: user?.interests || [],
      skills: user?.skills || [],
    })
  }

  return (
    <div>
      <Header title={"Update Personal Information"}>
        Update the User Information
      </Header>
      <DefaultUserForm user={user} onChange={onSubmit} />
    </div>
  )
}
