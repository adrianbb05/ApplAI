"use client"

import { Button } from "@/components/ui/button"
import { useUserStore } from "@/lib/store"
import { finishUserOnboarding } from "@services/db/onboardingService"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"

export default function InterestsNavigation() {
  const { user, clearUser } = useUserStore()
  const router = useRouter()
  const [isDisabled, setIsDisabled] = useState(true)
  const interestCount = user?.interests?.length || 0

  useEffect(() => {
    setIsDisabled(interestCount < 5)
  }, [interestCount])

  const handleContinue = async () => {
    if (interestCount >= 5) {
      try {
        if (user) {
          await finishUserOnboarding(user).then(() => {
            clearUser()
            toast.success("Profile setup completed.")
            router.push("/overview")
          })
        }
      } catch (error) {
        toast.error("Information could not be saved.")
      }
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
        variant="primary"
        className={
          isDisabled ? " w-[200px] cursor-not-allowed opacity-50" : "w-[200px]"
        }
      >
        {isDisabled
          ? `Select ${5 - interestCount} more interest${interestCount === 4 ? "" : "s"}`
          : "Finish Setup"}
      </Button>
    </div>
  )
}
