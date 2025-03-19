"use client"

import { useUserStore } from "@/lib/store"
import { predefinedInterests } from "@/lib/constants/interests"
import { useEffect, useState } from "react"
import InterestSelectionBadge from "./Interest-Selection-Badge"

export default function AllCustomInterests() {
  const { user } = useUserStore()
  const [customInterests, setCustomInterests] = useState<string[]>([])

  useEffect(() => {
    const userCustomInterests =
      user?.interests?.filter(
        (interest) => !predefinedInterests.includes(interest)
      ) || []
    setCustomInterests(userCustomInterests)
  }, [user?.interests])

  if (customInterests.length === 0) return null

  return (
    <>
      {customInterests.map((interestTitle) => (
        <InterestSelectionBadge key={`${interestTitle}_custom_interest`}>
          {interestTitle}
        </InterestSelectionBadge>
      ))}
    </>
  )
}
