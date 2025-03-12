"use client"

import Button from "@/components/Button"
import SelectionButton from "@/components/SelectionButton"
import { useState } from "react"
import { saveSkills } from "@/services/skillsService"
import { useSkillsStore } from "@/lib/store"

const defaultSkills = [
  { skillName: "java" },
  { skillName: "js" },
  { skillName: "ts" },
  { skillName: "sql" },
  { skillName: "react" },
]

export default function Page() {
  const { selectedSkills, clearSkills } = useSkillsStore()
  const [customSkillInput, setCustomSkillInput] = useState("")
  const [allSkills, setAllSkills] = useState(defaultSkills)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedSkills.length === 0) {
      alert("Please select at least one skill")
      return
    }

    setIsSubmitting(true)
    try {
      // Convert skills from store format to API format
      const skillsForApi = selectedSkills.map((skill) => ({
        skillName: skill.name,
      }))
      await saveSkills(skillsForApi)
      window.location.href = "/onboarding/interests"
    } catch (error) {
      console.error("Error saving skills:", error)
      setIsSubmitting(false)
      alert("Failed to save skills. Please try again.")
    }
  }

  const handleCustomSkillAdd = () => {
    if (customSkillInput.trim()) {
      const newSkill = {
        skillName: customSkillInput.trim(),
      }
      setAllSkills((prevSkills) => [...prevSkills, newSkill])
      setCustomSkillInput("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Select Your Skills</h1>
      <p className="mb-6 text-gray-600">
        Choose the skills you have or add custom ones
      </p>

      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex gap-2">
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

          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill) => (
              <SelectionButton
                key={skill.skillName}
                skillName={skill.skillName}
              />
            ))}
          </div>
        </div>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Next"}
        </Button>
      </div>
    </form>
  )
}
