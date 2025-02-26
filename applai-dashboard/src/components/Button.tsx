import React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" // Custom prop
  className?: string
}

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "flex h-[3.25rem] w-[22.5rem] cursor-pointer items-center justify-center gap-1 rounded px-1.5 py-[0.75rem] text-sm ",
        variant === "primary"
          ? "bg-monochrome-50/10 text-white"
          : "bg-gray-500 text-black",
        className
      )}
      {...props} // Spread all button props
    />
  )
}
