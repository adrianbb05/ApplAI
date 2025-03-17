import React from "react"
import { cn } from "@/lib/utils"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export default function Input(props: InputProps) {
  const { label, className, ...rest } = props

  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <label
        htmlFor={`${label}-id-label`}
        className="text-monochrome-100 text-sm font-normal leading-[1.125rem]"
      >
        {label}
      </label>
      <input
        id={`${label}-id-label`}
        className={cn(
          "placeholder:text-monochrome-200 flex items-start gap-2 self-stretch rounded bg-white/10 p-4 text-sm font-normal leading-[1.125rem] transition duration-150 ease-in focus:outline-none focus:ring-1 focus:ring-inset focus:ring-white/10",
          className
        )}
        {...rest}
      />
    </div>
  )
}
