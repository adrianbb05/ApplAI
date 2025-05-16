import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@components/ui/accordion"
import { LocalLLMConnectionGuide } from "@/app/(dashboard)/generate/component/connectionFailed/LocalLLMConnectionGuide"
import { DockerLLMConnectionGuide } from "@/app/(dashboard)/generate/component/connectionFailed/DockerOllamaAvailabilityFix"

export default function DevConnectionGuide() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-full max-w-3xl p-4">
        <h1 className="mb-4 text-center text-2xl font-bold">
          Connection Issue Detected
        </h1>
        <p className="mb-6 text-center">
          Follow the steps below to resolve the issue and restore the
          connection.
        </p>
        <Accordion type="single" collapsible>
          <AccordionItem value="local-fix">
            <AccordionTrigger>Local LLM Connection Guide</AccordionTrigger>
            <AccordionContent>
              <LocalLLMConnectionGuide />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="docker-fix">
            <AccordionTrigger>Docker LLM Connection Guide</AccordionTrigger>
            <AccordionContent>
              <DockerLLMConnectionGuide />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
