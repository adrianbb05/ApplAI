"use client"

import { Button } from "@/components/ui/button"
import { WritingSampleTitleInput } from "./WritingSampleTitleInput"
import { WritingSampleTextArea } from "./WritingSampleTextArea"
import { useWritingSampleForm } from "@/app/(dashboard)/hooks/useWritingSampleForm"

export default function WritingSampleUploader() {
  const { title, text, handleTitleChange, handleTextChange, handleSubmit } =
    useWritingSampleForm()

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <WritingSampleTitleInput value={title} onChange={handleTitleChange} />
      <WritingSampleTextArea value={text} onChange={handleTextChange} />
      <Button type="submit" className="w-full">
        Upload Sample
      </Button>
    </form>
  )
}
