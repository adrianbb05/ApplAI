import Badge from "@components/profile/selection/badge/Badge"
import Divider from "@components/Divider"
import { Minus, Plus } from "lucide-react"
import React, { ReactNode } from "react"

export interface SelectionBadgeProps {
  isSelected: boolean
  children: ReactNode
}

export default function DefaultSelectionBadge({
  isSelected,
  children,
}: SelectionBadgeProps) {
  return (
    <Badge
      className={`${isSelected && "bg-accent/20 shadow-[0px_4px_4px_rgba(30,144,255,0.1),_inset_0px_2px_4px_rgba(30,144,255,0.25)]"} h-9 transition-colors duration-300 ease-in-out`}
    >
      {children}
      <Divider direction="vertical" className="bg-white/10" />
      <div className="relative h-[18px] w-[18px]">
        <div
          className={`absolute transition-all duration-300 ${isSelected ? "opacity-100" : "opacity-0"}`}
        >
          <Minus size={18} />
        </div>
        <div
          className={`absolute transition-all duration-300 ${isSelected ? "opacity-0" : "opacity-100"}`}
        >
          <Plus size={18} />
        </div>
      </div>
    </Badge>
  )
}
