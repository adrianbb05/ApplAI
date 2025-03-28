"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import SkillSelection from "@components/SkillSelection"
import { useUserStore } from "@lib/store"
import { updateSkills } from "@services/profileSettingsService"

export default function Skills() {
  const { user, setUser } = useUserStore()

  const onClick = async () => {
    setUser({
      skills: user?.skills || [],
      interests: user?.interests || [],
      information: user?.information,
    })
    if (user) {
      await updateSkills(user)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <SkillSelection />
      <div className="flex justify-end">
        <Button variant="primary" onClick={onClick}>
          Submit
        </Button>
      </div>
    </div>
  )
}
