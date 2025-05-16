import { useEffect, useState } from "react"
import { checkLLMConnection } from "@services/llmService"
import { toast } from "sonner"

export function useLLMAvailability() {
  const [isLLMAvailable, setIsLLMAvailable] = useState<boolean | undefined>(
    undefined
  )

  useEffect(() => {
    checkLLMConnection()
      .then(() => {
        setIsLLMAvailable(true)
      })
      .catch(() => {
        setIsLLMAvailable(false)
        toast.error("LLM is not available")
      })
  }, [])

  return isLLMAvailable
}
