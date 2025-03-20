"use client"

import { useUserStore } from "@lib/store"
import React from "react"
import SelectionBadge from "../../../app/(auth)/onboarding/components/Selection-Badge"

interface SkillSelectionBadgeProps {
  children: React.ReactNode
}

export default function SkillSelectionBadge({
  children,
}: SkillSelectionBadgeProps) {
  const { user, addSkill, removeSkill } = useUserStore()
  const isSelected = user!.skills!.some((skill) => skill === children)

  function handleSelection(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    e.preventDefault()
    e.stopPropagation()

    if (isSelected) {
      removeSkill(children as string)
    } else {
      addSkill(children as string)
    }
  }

  return (
    <div onClick={handleSelection} className="cursor-pointer">
      <SelectionBadge isSelected={isSelected}>{children}</SelectionBadge>
    </div>
  )
}
