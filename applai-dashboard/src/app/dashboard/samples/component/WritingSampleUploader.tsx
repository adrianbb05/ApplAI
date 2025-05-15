"use client"

import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import React, { ChangeEvent, FormEvent, useState } from "react"
import { saveSample } from "@services/sampleService"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"

export default function WritingSampleUploader() {
  const [title, setTitle] = useState("")
  const [text, setText] = useState("")

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value)
  }

  const handleTextChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    saveSample(text, title)
      .then((response) => {
        if (response.success) {
          toast.success(response.message)
        } else {
          toast.error(response.message)
        }
      })
      .catch(() => {
        toast.error("An unexpected error occurred.")
      })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="mb-2 block font-medium text-gray-300">Title</label>
        <Input
          value={title}
          onChange={handleTitleChange}
          placeholder="Enter a title for your sample"
          className="text-gray-200"
        />
      </div>
      <div>
        <label className="mb-2 block font-medium text-gray-300">
          Paste your text sample
        </label>
        <Textarea
          value={text}
          onChange={handleTextChange}
          rows={6}
          placeholder="Paste or type your writing sample here..."
          className="text-gray-200"
        />
      </div>
      <Button type="submit" className="w-full">
        Upload
      </Button>
    </form>
  )
}
