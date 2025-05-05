import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { LocalOllamaAvailabilityFix } from "@/app/dashboard/generate/component/LocalOllamaAvailabilityFix"
import { DockerLLMAvailabilityFix } from "@/app/dashboard/generate/component/DockerOllamaAvailabilityFix"

export function OllamaAvailabilityHelper() {
  return (
   <div className="flex justify-center items-center">
      <div className="w-full max-w-3xl p-4">
        <Accordion type="single" collapsible>
          <AccordionItem value="local-fix">
            <AccordionTrigger>Local LLM Connection Fix</AccordionTrigger>
            <AccordionContent>
              <LocalOllamaAvailabilityFix />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="docker-fix">
            <AccordionTrigger>Docker LLM Connection Fix</AccordionTrigger>
            <AccordionContent>
              <DockerLLMAvailabilityFix />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
