import { CopyBlock } from "@components/CopyBlock"
import { RetryConnectionButton } from "@/app/(dashboard)/generate/component/connectionFailed/RetryConnectionButton"
import { ExternalLink } from "@components/ExternalLink"
import { SecondTitle } from "@components/SecondTitle"
import { StepList } from "@components/StepList"
import { LLM } from "@lib/ai/model"

export function DockerLLMConnectionGuide() {
  return (
    <div className="mx-auto max-w-3xl p-6">
      <h1 className="mb-4 text-2xl font-bold">
        Fixing LLM Connection Issues in Docker (DEVS)
      </h1>
      <p className="mb-4">
        If you are experiencing issues connecting to the LLM running in Docker,
        follow these steps to ensure the Docker container is set up and running
        correctly:
      </p>

      <SecondTitle>Step 1: Set Up the Environment</SecondTitle>
      <StepList
        steps={[
          <>
            Ensure the `.env` file in the `docker` directory is configured
            correctly:
            <CopyBlock textToCopy="OLLAMA_PORT=11434" />
            <CopyBlock textToCopy={`OLLAMA_MODEL=${LLM}`} />
          </>,
        ]}
      />

      <SecondTitle>Step 2: Build and Start the Docker Container</SecondTitle>
      <StepList
        steps={[
          "Navigate to the `docker` directory in your terminal.",
          <>
            Run the following command to build and start the container:
            <CopyBlock textToCopy="docker-compose up --build -d" />
          </>,
          <>
            Verify the container is running by checking the Docker container
            list:
            <CopyBlock textToCopy="docker ps" />
          </>,
        ]}
      />

      <SecondTitle>Step 3: Verify LLM Availability</SecondTitle>
      <StepList
        steps={[
          'To verify that the LLM is running, press the "Retry connection" button',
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
