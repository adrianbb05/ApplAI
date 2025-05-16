import { Textarea } from "@/components/ui/textarea"
import React, { ChangeEvent } from "react"

interface WritingSampleTextAreaProps {
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
}

export function WritingSampleTextArea({
  value,
  onChange,
}: WritingSampleTextAreaProps) {
  return (
    <div>
      <label className="mb-2 block font-medium text-gray-300">
        Paste your text sample
      </label>
      <Textarea
        value={value}
        onChange={onChange}
        rows={6}
        placeholder="Paste or type your writing sample here..."
        className="text-gray-200"
      />
    </div>
  )
}
