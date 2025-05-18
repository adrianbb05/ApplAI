import { Input } from "@/components/ui/input"
import React, { ChangeEvent } from "react"

interface WritingSampleTitleInputProps {
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

export function WritingSampleTitleInput({
  value,
  onChange,
}: WritingSampleTitleInputProps) {
  return (
    <div>
      <label className="mb-2 block font-medium text-gray-300">Title</label>
      <Input
        value={value}
        onChange={onChange}
        placeholder="Enter a title for your sample"
        className="text-gray-200"
      />
    </div>
  )
}
