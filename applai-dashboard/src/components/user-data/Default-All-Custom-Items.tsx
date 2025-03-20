"use client"

import React, { useEffect, useState } from "react"
import { useUserStore } from "@lib/store"
import DefaultSelectionBadge from "@components/user-data/Default-Selection-Badge"

interface AllCustomItemsProps {
  predefinedItems: string[]
  userItemsKey: "skills" | "interests"
}

export default function DefaultAllCustomItems({
  predefinedItems,
  userItemsKey,
}: AllCustomItemsProps) {
  const { user } = useUserStore()
  const [customItems, setCustomItems] = useState<string[]>([])

  useEffect(() => {
    const userCustomItems =
      user?.[userItemsKey]?.filter(
        (item: string) => !predefinedItems.includes(item)
      ) || []
    setCustomItems(userCustomItems)
  }, [user?.[userItemsKey], predefinedItems])

  if (customItems.length === 0) return null

  return (
    <>
      {customItems.map((itemTitle) => (
        <DefaultSelectionBadge
          key={`${itemTitle}_custom_${userItemsKey}`}
          userItemsKey={userItemsKey}
        >
          {itemTitle}
        </DefaultSelectionBadge>
      ))}
    </>
  )
}
