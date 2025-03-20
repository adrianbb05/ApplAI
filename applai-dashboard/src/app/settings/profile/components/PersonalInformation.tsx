import Header from "@/app/(auth)/onboarding/components/Header"
import { DefaultUserForm, DefaultUserFormSchema } from "@components/ui/userForm"
import { z } from "zod"
import { useUserStore } from "@lib/store"

export default function PersonalInformation() {
  const { user, setUser } = useUserStore()

  const onPersonalInformationSubmit = (
    formData: z.infer<typeof DefaultUserFormSchema>
  ) => {
    setUser({
      information: formData,
      skills: user?.skills || [],
      interests: user?.interests || [],
    })
  }

  return (
    <div>
      <Header title={"Update Personal Information"}>
        Update the User Information
      </Header>
      <DefaultUserForm
        onSubmit={onPersonalInformationSubmit}
        user={user}
        buttonText={"Submit"}
      />
    </div>
  )
}
