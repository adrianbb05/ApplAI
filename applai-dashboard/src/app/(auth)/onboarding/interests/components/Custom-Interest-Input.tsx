"use client"

import { useUserStore } from "@/lib/store"
import { predefinedInterests } from "@/lib/constants/interests"
import { useState } from "react"

export default function CustomInterestInput() {
  const [newInterest, setNewInterest] = useState("")
  const { user, addInterest } = useUserStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!newInterest.trim()) return

    const normalizedInterest = newInterest.trim()
    const existsInPredefined = predefinedInterests.some(
      (interest) => interest.toLowerCase() === normalizedInterest.toLowerCase()
    )

    const alreadyAdded = user?.interests?.some(
      (interest) => interest.toLowerCase() === normalizedInterest.toLowerCase()
    )

    if (!alreadyAdded) {
      if (existsInPredefined) {
        const predefinedInterest = predefinedInterests.find(
          (interest) =>
            interest.toLowerCase() === normalizedInterest.toLowerCase()
        )
        addInterest(predefinedInterest || normalizedInterest)
      } else {
        addInterest(normalizedInterest)
      }
    }

    setNewInterest("")
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4 mt-4 flex w-full max-w-md">
      <input
        type="text"
        value={newInterest}
        onChange={(e) => setNewInterest(e.target.value)}
        placeholder="Add your own interest..."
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
