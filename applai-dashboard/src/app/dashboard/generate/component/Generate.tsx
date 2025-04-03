"use client"

import { useState } from "react"
import { Button } from "@components/ui/button"
import { generateCoverLetter } from "@services/llmService"

export default function Generate() {
  const [loading, setLoading] = useState<boolean | undefined>(undefined)
  const [result, setResult] = useState("")
  const [inputValue, setInputValue] = useState("")

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value)
  }

  async function handleClick() {
    setLoading(true)
    const text = await generateCoverLetter(inputValue)
    setResult(text)
    setLoading(false)
  }

  if (loading === undefined) {
    return (
      <>
        <textarea
          rows={10}
          onChange={handleInputChange}
          className="w-full overflow-auto whitespace-pre-wrap rounded border p-2"
        />
        <Button
          onClick={handleClick}
          variant={"primary"}
          disabled={!inputValue}
        >
          {!inputValue ? "Enter job description" : "Generate Cover Letter"}
        </Button>
      </>
    )
  }

  if (loading) {
    return <>Loading...</>
  }

  return <>{result}</>
}
