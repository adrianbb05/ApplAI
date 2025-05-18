import { useEffect, useState } from "react"
import { checkLLMConnection } from "@services/llmService"
import { toast } from "sonner"

/**
 * Custom React hook to check the availability of the LLM (Language Model).
 *
 * This hook checks if the LLM is available and updates the state accordingly.
 * It also handles error cases and displays a toast notification if the LLM is not available.
 *
 * @returns {boolean | undefined} - Returns true if LLM is available, false if not, and undefined while checking.
 */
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
