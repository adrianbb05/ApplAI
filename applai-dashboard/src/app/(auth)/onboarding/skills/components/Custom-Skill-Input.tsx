"use client"

import { useUserStore } from "@/lib/store"
import { predefinedSkills } from "@/lib/constants/skills"
import { useState } from "react"

export default function CustomSkillInput() {
  const [newSkill, setNewSkill] = useState("")
  const { user, addSkill } = useUserStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newSkill.trim()) return

    const normalizedSkill = newSkill.trim()
    const existsInPredefined = predefinedSkills.some(
      (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
    )

    const alreadyAdded = user?.skills?.some(
      (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
    )

    if (!alreadyAdded) {
      if (existsInPredefined) {
        const predefinedSkill = predefinedSkills.find(
          (skill) => skill.toLowerCase() === normalizedSkill.toLowerCase()
        )
        addSkill(predefinedSkill || normalizedSkill)
      } else {
        addSkill(normalizedSkill)
      }
    }

    setNewSkill("")
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 mt-4 flex w-full max-w-md">
      <input
        type="text"
        value={newSkill}
        onChange={(e) => setNewSkill(e.target.value)}
        placeholder="Add your own skill..."
        className="mr-2 flex-grow rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Add
      </button>
    </form>
  )
}
