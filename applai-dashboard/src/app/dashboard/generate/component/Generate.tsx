"use client"

import { useState } from "react"
import { Button } from "@components/ui/button"
import { generateCoverLetter } from "@services/llmService"
import { Textarea } from "@components/ui/textarea"
import { geistMono } from "@styles/fonts"

export default function Generate() {
  const [loading, setLoading] = useState<boolean>(false)
  const [inputValue, setInputValue] = useState("")

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value)
  }

  async function handleClick() {
    setLoading(true)
    const text = await generateCoverLetter(inputValue).then(() => {
      setLoading(false)
      // TODO: redirect to new page with text as prop
    })
  }

  if (loading) {
    return <>Loading...</>
  }

  return (
    <div className="m-20 flex flex-col gap-4">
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
            {!inputValue ? "Job description missing" : "Generate Cover Letter"}
          </Button>
        </div>
      </div>
    </div>
  )
}
