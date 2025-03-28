"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import InterestSelection from "@components/InterestSelection"
import { useUserStore } from "@lib/store"
import { updateInterests } from "@services/profileSettingsService"

export default function Interests() {
  const { user, setUser } = useUserStore()

  const onClick = async () => {
    setUser({
      information: user?.information,
      skills: user?.skills || [],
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
      <div className="flex justify-end">
        <Button variant="primary" onClick={onClick}>
          Submit
        </Button>
      </div>
    </div>
  )
}
