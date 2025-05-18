import { cn } from "@lib/utils"
import React, { ReactNode } from "react"

interface BadgeProps {
  className?: string
  children: ReactNode
}

export default function Badge({ className, children }: BadgeProps) {
  return (
    <div
      className={cn(
        "flex w-fit flex-row items-center gap-2 rounded-full border-[0.5px] border-white/10 bg-white/10 px-4 py-2 text-xs shadow-[inset_0px_2px_4px_rgba(255,255,255,0.1)] drop-shadow-lg",
        className
      )}
    >
      {children}
    </div>
  )
}
