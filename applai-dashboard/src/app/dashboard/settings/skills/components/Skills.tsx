"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import SkillSelection from "@components/profile/selection/SkillSelection"

export default function Skills() {
  return (
    <div className="flex flex-col gap-4">
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <SkillSelection />
    </div>
  )
}
