"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import InterestSelection from "@components/InterestSelection"
import { useUserStore } from "@lib/store"
import { updateInterests } from "@services/profileSettingsService"

export default function Interests() {
  const { user, setUser } = useUserStore()

  const onSubmit = async () => {
    setUser({
      interests: user?.interests || [],
    })
    if (user) {
      await updateInterests(user)
    }
  }

  return (
    <div>
      <Header title={"Update Interests"}>Update the User Interests</Header>
      <InterestSelection />
      <Button variant="primary" onSubmit={onSubmit}>
        Submit
      </Button>
    </div>
  )
}
