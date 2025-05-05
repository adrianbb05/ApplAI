import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { LocalLLMConnectionGuide } from "@/app/dashboard/generate/component/LocalLLMConnectionGuide"
import { DockerLLMConnectionGuide } from "@/app/dashboard/generate/component/DockerOllamaAvailabilityFix"

export function OllamaAvailabilityHelper() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-3xl p-4">
        <Accordion type="single" collapsible>
          <AccordionItem value="local-fix">
            <AccordionTrigger>Local LLM Connection Fix</AccordionTrigger>
            <AccordionContent>
              <LocalLLMConnectionGuide />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="docker-fix">
            <AccordionTrigger>Docker LLM Connection Fix</AccordionTrigger>
            <AccordionContent>
              <DockerLLMConnectionGuide />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
