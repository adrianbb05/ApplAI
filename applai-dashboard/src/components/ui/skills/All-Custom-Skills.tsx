"use client"

import { useUserStore } from "@lib/store"
import { predefinedSkills } from "@lib/constants/skills"
import { useEffect, useState } from "react"
import SkillSelectionBadge from "@components/ui/skills/Skill-Selection-Badge"

export default function AllCustomSkills() {
  const { user } = useUserStore()
  const [customSkills, setCustomSkills] = useState<string[]>([])

  // Filter out custom skills that aren't in the predefined list
  useEffect(() => {
    const userCustomSkills =
      user?.skills?.filter((skill) => !predefinedSkills.includes(skill)) || []
    setCustomSkills(userCustomSkills)
  }, [user?.skills])

  if (customSkills.length === 0) return null

  return (
    <>
      {customSkills.map((skillTitle) => (
        <SkillSelectionBadge key={`${skillTitle}_custom_skill`}>
          {skillTitle}
        </SkillSelectionBadge>
      ))}
    </>
  )
}
