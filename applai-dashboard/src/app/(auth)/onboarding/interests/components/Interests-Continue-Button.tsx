"use client"

import Button from "@/components/Button"
import { useUserStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"

export default function InterestsContinueButton() {
  const { user } = useUserStore()
  const router = useRouter()
  const [isDisabled, setIsDisabled] = useState(true)
  const interestCount = user?.interests?.length || 0

  useEffect(() => {
    setIsDisabled(interestCount < 3)
  }, [interestCount])

  const handleContinue = () => {
    if (interestCount >= 3) {
      router.push("/private")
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
          ? `Select ${3 - interestCount} more interest${interestCount === 2 ? "" : "s"}`
          : "Continue"}
      </Button>
      {isDisabled && (
        <p className="mt-2 text-sm text-red-400">
          Please select at least 3 interests to continue
        </p>
      )}
    </div>
  )
}
