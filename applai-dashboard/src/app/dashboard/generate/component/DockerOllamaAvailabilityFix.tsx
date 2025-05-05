import { CopyBlock } from "@components/CopyBlock"
import { RetryConnectionButton } from "@/app/dashboard/generate/component/RetryConnectionButton"

export function DockerLLMAvailabilityFix() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-bold">
        Fixing LLM Connection Issues (Docker)
      </h1>
      <p className="mb-4">
        If you are experiencing issues connecting to the LLM running in Docker,
        follow these steps to ensure the Docker container is set up and running
        correctly:
      </p>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 1: Set Up the Environment
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>
          Ensure the `.env` file in the `docker` directory is configured
          correctly. For example:
          <CopyBlock textToCopy="OLLAMA_PORT=11434" />
          <CopyBlock textToCopy="OLLAMA_MODEL=llama3.2:1b" />
        </li>
      </ol>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 2: Build and Start the Docker Container
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>Navigate to the `docker` directory in your terminal.</li>
        <li>
          Run the following command to build and start the container:
          <CopyBlock textToCopy="docker-compose up --build -d" />
        </li>
        <li>
          Verify the container is running by checking the Docker container list:
          <CopyBlock textToCopy="docker ps" />
        </li>
      </ol>

      <h2 className="mb-2 mt-6 text-xl font-semibold">
        Step 3: Verify LLM Availability
      </h2>
      <ol className="mb-4 list-inside list-decimal">
        <li>
          To verify that the LLM is running, press the "Retry connection" button
        </li>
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
