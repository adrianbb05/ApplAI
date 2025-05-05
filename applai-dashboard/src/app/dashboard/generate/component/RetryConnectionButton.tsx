"use client"

import { Button } from "@components/ui/button"
import { useState } from "react"
import { checkLLMConnection } from "@services/llmService"
import { toast } from "sonner"

export function RetryConnectionButton() {
  const [loading, setLoading] = useState(false)

  const handleRefresh = async () => {
    setLoading(true)
    try {
      await checkLLMConnection()
      toast.success("LLM is now available")
      window.location.reload()
    } catch {
      toast.error("LLM is still not available")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-8 flex gap-4">
      <Button onClick={handleRefresh} disabled={loading}>
        {loading ? "Refreshing..." : "Retry connection"}
      </Button>
    </div>
  )
}
