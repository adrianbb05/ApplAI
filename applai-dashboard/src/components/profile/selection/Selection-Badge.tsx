"use client"

import { useUserStore } from "@lib/store"
import React, { ReactNode } from "react"
import DefaultSelectionBadge from "@components/profile/selection/badge/Default-Selection-Badge"

interface DefaultSelectionBadgeProps {
  children: ReactNode
  userItemsKey: "skills" | "interests"
}

export default function SelectionBadge({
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
      <DefaultSelectionBadge isSelected={isSelected || false}>
        {children}
      </DefaultSelectionBadge>
    </div>
  )
}
