"use client"

import React, { ChangeEvent, useState } from "react"
import { generateCoverLetter } from "@services/llmService"
import { redirect } from "next/navigation"
import { saveGeneratedDocument } from "@services/coverLetterService"
import { toast } from "sonner"
import { LoadingScreen } from "@components/LoadingScreen"
import DevConnectionGuide from "@/app/dashboard/generate/component/connectionFailed/DevConnectionGuide"
import { useLLMAvailability } from "@/app/dashboard/hooks/useLLMAvailability"
import { CoverLetterForm } from "@/app/dashboard/generate/component/CoverLetterForm"

export default function Generate() {
  const [loading, setLoading] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const isLLMAvailable = useLLMAvailability()

  async function coverLetterLoading() {
    setLoading(true)
    const generatedCoverLetter: any = await generateCoverLetter(inputValue)
    setLoading(false)
    return generatedCoverLetter
  }

  async function handleClick() {
    const generatedCoverLetter = await coverLetterLoading()
    const generatedDocument = await saveGeneratedDocument(generatedCoverLetter)
    if (!generatedDocument || typeof generatedDocument === "string") {
      toast.error("Error saving the cover letter")
    } else {
      toast.success("Cover letter was saved on the Database")
      const id = generatedDocument.id
      if (id) {
        redirect(`/dashboard/overview/coverLetter?coverLetterId=${id}`)
      }
    }
  }

  if (isLLMAvailable === undefined) {
    return <LoadingScreen textToDisplay="Checking LLM Availability" />
  } else if (!isLLMAvailable) {
    return <DevConnectionGuide />
  }

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value)
  }

  return (
    <>
      {loading && <LoadingScreen textToDisplay="Generating cover letter" />}
      <CoverLetterForm
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSubmit={handleClick}
        loading={loading}
      />
    </>
  )
}
