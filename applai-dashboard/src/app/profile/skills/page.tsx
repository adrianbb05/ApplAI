"use client"

import { redirect } from "next/navigation"
import { saveSkills, Skill } from "@services/skillsService"
import SelectionButton from "@components/SelectionButton"
import React, { useState } from "react"

const defaultSkills: Skill[] = [
  { skillName: "java" },
  { skillName: "js" },
  { skillName: "ts" },
  { skillName: "sql" },
  { skillName: "react" },
]

export default function SkillsInput() {
  const [customSkill, setCustomSkill] = useState<Skill>()
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
  const skills: Skill[] = defaultSkills

  const handleSubmit = () => {
    saveSkills(selectedSkills).then(() => {
      redirect("/profile/interests")
    })
  }

  const handleCustomSkillChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setCustomSkill({ skillName: event.target.value })
  }

  const handleCustomSkillAdd = () => {
    if (customSkill) {
      skills.push(customSkill)
      setCustomSkill(undefined)
    }
  }

  const skillComponents = []
  for (const skill of skills) {
    skillComponents.push(<SelectionButton skillName={skill.skillName as string} />)
  }

  return (
    <>
      <div className="grid-cols-1">
        <div>
          <input
            type="text"
            value={customSkill?.skillName || ""}
            onChange={handleCustomSkillChange}
            placeholder="Custom skill"
          />
          <button onClick={handleCustomSkillAdd}>Add</button>
        </div>
        <div>{skillComponents}</div>
        <button type="submit" onSubmit={handleSubmit}>
          Next
        </button>
      </div>
    </>
  )
}
