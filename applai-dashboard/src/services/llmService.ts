"use server"

import { ollama } from "ollama-ai-provider"
import { generateText } from "ai"
import { getCoverLetterPrompt } from "@lib/prompt/prompt"
import { getUserDataFromDB } from "@services/personalInformationService"

/**
 * Generates a cover letter interacting with the llama3.2:3b LLM based on the provided job description and user data.
 * @param jobDescription - The job description for which the cover letter is to be generated.
 */
export async function generateCoverLetter(jobDescription: string) {
  const userData = await getUserDataFromDB()

  const { information, skills, interests } = userData

  const { text } = await generateText({
    model: ollama("llama3.2:3b"),
    prompt: getCoverLetterPrompt(
      interests,
      skills,
      information,
      jobDescription
    ),
    // FIXME: fix output format (try to make the llm always return the same JSON Format)
  })

  return text
}
