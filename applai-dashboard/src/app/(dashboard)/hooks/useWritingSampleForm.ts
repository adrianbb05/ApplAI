import { useState, ChangeEvent, FormEvent } from "react"
import { saveSample } from "@services/db/sampleService"
import { toast } from "sonner"

export function useWritingSampleForm() {
  const [title, setTitle] = useState("")
  const [text, setText] = useState("")

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value)
  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) =>
    setText(e.target.value)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    try {
      const response = await saveSample(text, title)
      if (response.success) {
        toast.success(response.message)
        setTitle("")
        setText("")
      } else {
        toast.error(response.message)
      }
    } catch {
      toast.error("An unexpected error occurred.")
    } finally {
    }
  }

  return {
    title,
    text,
    handleTitleChange,
    handleTextChange,
    handleSubmit,
  }
}
