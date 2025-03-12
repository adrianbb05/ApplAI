"use client"

import { redirect } from "next/navigation"
import { saveSkills, Skill } from "@services/skillsService"
import SelectionButton from "@components/SelectionButton"
import React, { useState } from "react"
import Button from "@/components/Button"

const defaultSkills: Skill[] = [
  { skillName: "java" },
  { skillName: "js" },
  { skillName: "ts" },
  { skillName: "sql" },
  { skillName: "react" },
]

export default function Page() {
  const [customSkillInput, setCustomSkillInput] = useState("")
  const [allSkills, setAllSkills] = useState<Skill[]>(defaultSkills)
  const [selectedSkillNames, setSelectedSkillNames] = useState<Set<string>>(
    new Set()
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedSkillNames.size === 0) {
      alert("Please select at least one skill")
      return
    }

    setIsSubmitting(true)

    // Convert selected skill names to Skill objects
    const selectedSkills = Array.from(selectedSkillNames).map((name) => {
      return { skillName: name }
    })

    try {
      await saveSkills(selectedSkills)
      window.location.href = "/onboarding/interests" // Using window.location instead of redirect for client components
    } catch (error) {
      console.error("Error saving skills:", error)
      setIsSubmitting(false)
      alert("Failed to save skills. Please try again.")
    }
  }

  const handleCustomSkillAdd = () => {
    if (customSkillInput.trim()) {
      const newSkill = { skillName: customSkillInput.trim() }
      setAllSkills((prevSkills) => [...prevSkills, newSkill])
      setSelectedSkillNames((prev) =>
        new Set(prev).add(customSkillInput.trim())
      )
      setCustomSkillInput("")
    }
  }

  const handleSkillSelection = (skillName: string, isSelected: boolean) => {
    setSelectedSkillNames((prev) => {
      const updatedSet = new Set(prev)
      if (isSelected) {
        updatedSet.add(skillName)
      } else {
        updatedSet.delete(skillName)
      }
      return updatedSet
    })
  }

  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Select Your Skills</h1>
      <p className="mb-6 text-gray-600">
        Choose the skills you have or add custom ones
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={customSkillInput}
              onChange={(e) => setCustomSkillInput(e.target.value)}
              placeholder="Add a custom skill"
              className="flex-1 rounded border p-2"
            />
            <button
              type="button"
              onClick={handleCustomSkillAdd}
              className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300"
            >
              Add
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {allSkills.map((skill) => (
              <SelectionButton
                key={skill.skillName}
                skillName={skill.skillName as string}
                initialSelected={selectedSkillNames.has(
                  skill.skillName as string
                )}
                onSelectionChange={handleSkillSelection}
              />
            ))}
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Next"}
        </Button>
      </form>
    </div>
  )
}
