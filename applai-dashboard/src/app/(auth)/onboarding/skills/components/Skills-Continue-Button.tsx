"use client"

import Button from "@/components/Button"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function SkillsContinueButton() {
  const { user } = useUserStore()
  const router = useRouter()
  const [isDisabled, setIsDisabled] = useState(true)
  const skillCount = user?.skills?.length || 0

  useEffect(() => {
    setIsDisabled(skillCount < 5)
  }, [skillCount])

  const handleContinue = () => {
    if (skillCount >= 5) {
      router.push("/onboarding/interests")
    }
  }

  return (
    <div className="mt-6">
      <Button
        onClick={handleContinue}
        disabled={isDisabled}
        className={isDisabled ? "cursor-not-allowed opacity-50" : ""}
      >
        {isDisabled
          ? `Select ${5 - skillCount} more skill${skillCount === 4 ? "" : "s"}`
          : "Continue"}
      </Button>
      {isDisabled && (
        <p className="mt-2 text-sm text-red-400">
          Please select at least 5 skills to continue
        </p>
      )}
    </div>
  )
}
