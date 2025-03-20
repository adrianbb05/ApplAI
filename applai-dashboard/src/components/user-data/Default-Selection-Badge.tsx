"use client"

import { useUserStore } from "@lib/store"
import React from "react"
import SelectionBadge from "../Selection-Badge"

interface DefaultSelectionBadgeProps {
  children: React.ReactNode
  userItemsKey: "skills" | "interests"
}

export default function DefaultSelectionBadge({
  children,
  userItemsKey,
}: DefaultSelectionBadgeProps) {
  const { user, addSkill, removeSkill, addInterest, removeInterest } =
    useUserStore()
  const isSelected = user?.[userItemsKey]?.some((item) => item === children)

  function handleSelection(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    e.preventDefault()
    e.stopPropagation()

    if (isSelected) {
      userItemsKey === "skills"
        ? removeSkill(children as string)
        : removeInterest(children as string)
    } else {
      userItemsKey === "skills"
        ? addSkill(children as string)
        : addInterest(children as string)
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
