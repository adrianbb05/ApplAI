"use client"

import { Button } from "@/components/ui/button"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"

export default function InterestsNavigation() {
  const { user } = useUserStore()
  const router = useRouter()
  const [isDisabled, setIsDisabled] = useState(true)
  const interestCount = user?.interests?.length || 0

  useEffect(() => {
    setIsDisabled(interestCount < 3)
  }, [interestCount])

  const handleContinue = () => {
    if (interestCount >= 3) {
      toast("User has been saved.")
      router.push("/private")
    }
  }

  return (
    <div className="flex w-full flex-row items-start justify-between">
      <Button
        variant="outline"
        className="w-[200px]"
        onClick={() => router.push("/onboarding/skills")}
      >
        Back
      </Button>
      <Button
        onClick={handleContinue}
        disabled={isDisabled}
        className={
          isDisabled ? " w-[200px] cursor-not-allowed opacity-50" : "w-[200px]"
        }
      >
        {isDisabled
          ? `Select ${3 - interestCount} more interest${interestCount === 2 ? "" : "s"}`
          : "Finish Setup"}
      </Button>
    </div>
  )
}
