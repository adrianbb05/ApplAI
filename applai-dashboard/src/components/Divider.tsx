import { cn } from "@/lib/utils"
import React from "react"

interface DividerProps {
  className?: string
  direction?: "horizontal" | "vertical"
}

export default function Divider({
  className,
  direction = "horizontal",
}: DividerProps) {
  const dividerClasses =
    direction === "horizontal" ? "h-px w-full" : "w-px h-full"

  return (
    <div className={cn(`bg-monochrome-50/15 ${dividerClasses}`, className)} />
  )
}
