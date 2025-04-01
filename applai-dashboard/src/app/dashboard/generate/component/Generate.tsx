"use client"

import { ollamaBaseCall } from "@/services/llmInteraction"
import { useState } from "react"
import { Button } from "@components/ui/button"

export default function Generate() {
  const [loading, setLoading] = useState<boolean | undefined>(undefined)
  const [result, setResult] = useState("")

  async function handleClick() {
    setLoading(true)
    const text = await ollamaBaseCall()
    setResult(text)
    setLoading(false)
  }

  if (loading === undefined) {
    return (
      <>
        <Button onClick={handleClick} disabled={loading} variant={"primary"}>
          Generate Cover Letter
        </Button>
      </>
    )
  }

  if (loading) {
    return <>Loading...</>
  }

  return <>{result}</>
}
