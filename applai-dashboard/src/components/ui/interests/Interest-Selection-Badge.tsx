"use client"

import { useUserStore } from "@lib/store"
import React from "react"
import SelectionBadge from "../../../app/(auth)/onboarding/components/Selection-Badge"

interface InterestSelectionBadgeProps {
  children: React.ReactNode
}

export default function InterestSelectionBadge({
  children,
}: InterestSelectionBadgeProps) {
  const { user, addInterest, removeInterest } = useUserStore()
  const isSelected = user?.interests?.some((interest) => interest === children)

  function handleSelection(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    e.preventDefault()
    e.stopPropagation()

    if (isSelected) {
      removeInterest(children as string)
    } else {
      addInterest(children as string)
    }
  }

  return (
    <div onClick={handleSelection} className="cursor-pointer">
      <SelectionBadge isSelected={isSelected || false}>
        {children}
      </SelectionBadge>
    </div>
  )
}
