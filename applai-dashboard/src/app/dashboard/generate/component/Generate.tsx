"use client"

import React, { ChangeEvent, useEffect, useState } from "react"
import { Button } from "@components/ui/button"
import { checkLLMConnection, generateCoverLetter } from "@services/llmService"
import { Textarea } from "@components/ui/textarea"
import { geistMono } from "@styles/fonts"
import { redirect } from "next/navigation"
import { saveGeneratedDocument } from "@services/coverLetterService"
import { toast } from "sonner"
import { LoadingScreen } from "@components/LoadingScreen"
import { OllamaAvailabilityHelper } from "@/app/dashboard/generate/component/OllamaAvailabilityHelper"

export default function Generate() {
  const [isLLMAvailable, setIsLLMAvailable] = useState<boolean | undefined>(
    undefined
  )
  const [loading, setLoading] = useState(false)
  const [inputValue, setInputValue] = useState("")

  useEffect(() => {
    checkLLMConnection()
      .then(() => {
        setIsLLMAvailable(true)
        toast.info("LLM is available")
      })
      .catch(() => {
        setIsLLMAvailable(false)
        toast.error("LLM is not available")
      })
  }, [])

  if (isLLMAvailable === undefined) {
    return (
      <LoadingScreen textToDisplay="Checking LLM Availability"></LoadingScreen>
    )
  } else if (!isLLMAvailable) {
    return <OllamaAvailabilityHelper />
  }

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value)
  }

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
        redirect(`/dashboard/generate/overview?coverLetterId=${id}`)
      }
    }
  }

  return (
    <>
      {loading && <LoadingScreen textToDisplay="Generating cover letter" />}
      <div className="m-20 flex flex-col gap-4 ">
        <div>
          <h1 className={`text-3xl font-bold ${geistMono.className}`}>
            Generate your Cover Letter
          </h1>
          <p>Enter Job description</p>
        </div>
        <div className="flex flex-col gap-40">
          <Textarea onChange={handleInputChange} />
          <div className="flex justify-end">
            <Button
              onClick={handleClick}
              variant="primary"
              disabled={!inputValue}
              className="w-fit"
            >
              {!inputValue
                ? "Job description missing"
                : "Generate Cover Letter"}
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
