"use client"

import { Button } from "@/components/ui/button"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function SkillsNavigation() {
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
    <div className="flex w-full flex-row items-start justify-between">
      <Button
        variant="outline"
        className="w-[200px]"
        onClick={() => router.push("/onboarding/personal-information")}
      >
        Back
      </Button>
      <Button
        onClick={handleContinue}
        disabled={isDisabled}
        variant="primary"
        className={
          isDisabled ? "w-[200px] cursor-not-allowed opacity-50 " : "w-[200px]"
        }
      >
        {isDisabled
          ? `Select ${5 - skillCount} more skill${skillCount === 4 ? "" : "s"}`
          : "Next"}
      </Button>
    </div>
  )
}
