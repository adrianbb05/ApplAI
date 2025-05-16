import { CopyBlock } from "@components/CopyBlock"
import { RetryConnectionButton } from "@/app/(dashboard)/generate/component/connectionFailed/RetryConnectionButton"
import { ExternalLink } from "@components/ExternalLink"
import { SecondTitle } from "@components/SecondTitle"
import { StepList } from "@components/StepList"
import { LLM } from "@lib/ai/model"

export function LocalLLMConnectionGuide() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-bold">
        Fixing LLM Connection Issues (Local Model)
      </h1>
      <p className="mb-4">
        If you are experiencing issues connecting to the LLM, follow these steps
        to ensure Ollama and the required model are installed correctly:
      </p>

      <SecondTitle>Step 1: Download and Install Ollama</SecondTitle>
      <StepList
        steps={[
          <>
            Visit the{" "}
            <ExternalLink href="https://ollama.com/download">
              Ollama official website
            </ExternalLink>{" "}
            to download the installer for your operating system.
          </>,
          "Run the installer and follow the on-screen instructions to complete the installation.",
        ]}
      />

      <SecondTitle>Step 2: Install an Ollama Model</SecondTitle>
      <StepList
        steps={[
          "Open a terminal or command prompt.",
          <>
            Use the following command to install the{" "}
            <code>
              <strong>{LLM}</strong>
            </code>{" "}
            model:
            <CopyBlock textToCopy={`ollama pull ${LLM}`} />
          </>,
        ]}
      />

      <SecondTitle>Step 3: Verify Installation</SecondTitle>
      <StepList
        steps={[
          <>
            To verify that Ollama and the model are installed correctly, run:
            <CopyBlock textToCopy="ollama list" />
          </>,
          "This command should display the list of installed models.",
        ]}
      />

      <p className="mt-6">
        For more information, visit the{" "}
        <ExternalLink href="https://ollama.com/docs">
          Ollama Documentation
        </ExternalLink>{" "}
        or the{" "}
        <ExternalLink href="https://github.com/ollama/ollama">
          Ollama GitHub Repository
        </ExternalLink>
        .
      </p>
      <RetryConnectionButton />
    </div>
  )
}
