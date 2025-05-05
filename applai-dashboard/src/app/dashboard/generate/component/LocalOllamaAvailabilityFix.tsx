import { CopyBlock } from "@components/CopyBlock"
import { RetryConnectionButton } from "@/app/dashboard/generate/component/RetryConnectionButton"

export function LocalOllamaAvailabilityFix() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Fixing LLM Connection Issues</h1>
      <p className="mb-4">
        If you are experiencing issues connecting to the LLM, follow these steps
        to ensure Ollama and the required model are installed correctly:
      </p>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 1: Download and Install Ollama
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>
          Visit the{" "}
          <a
            href="https://ollama.com/download"
            className="text-blue-500 underline"
          >
            Ollama official website
          </a>{" "}
          to download the installer for your operating system.
        </li>
        <li>
          Run the installer and follow the on-screen instructions to complete
          the installation.
        </li>
      </ol>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 2: Install an Ollama Model
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>Open a terminal or command prompt.</li>
        <li>
          Use the following command to install the{" "}
          <code>
            <strong>llama3.2:1b</strong>
          </code>{" "}
          model:
          <CopyBlock textToCopy="ollama pull llama3.2:1b" />
        </li>
      </ol>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 3: Verify Installation
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>
          To verify that Ollama and the model are installed correctly, run:
          <CopyBlock textToCopy="ollama list" />
        </li>
        <li>This command should display the list of installed models.</li>
      </ol>

      <p className="mt-6">
        For more information, visit the{" "}
        <a href="https://ollama.com/docs" className="text-blue-500 underline">
          Ollama Documentation
        </a>{" "}
        or the{" "}
        <a
          href="https://github.com/ollama/ollama"
          className="text-blue-500 underline"
        >
          Ollama GitHub Repository
        </a>
        .
      </p>
      <RetryConnectionButton />
    </div>
  )
}
