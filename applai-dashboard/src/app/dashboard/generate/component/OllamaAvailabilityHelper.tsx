import { LocalOllamaAvailabilityFix } from "@/app/dashboard/generate/component/LocalOllamaAvailabilityFix"
import { DockerLLMAvailabilityFix } from "@/app/dashboard/generate/component/DockerOllamaAvailabilityFix"

export function OllamaAvailabilityHelper() {
  return (
    <>
      <LocalOllamaAvailabilityFix />
      <DockerLLMAvailabilityFix />
    </>
  )
}
