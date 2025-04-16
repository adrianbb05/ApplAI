"use server"

import { ollama } from "ollama-ai-provider"
import { generateText } from "ai"
import { getCoverLetterPrompt } from "@lib/prompt/prompt"
import { getUserDataFromDB } from "@services/personalInformationService"

export async function generateCoverLetter(jobDescription: string) {
  const userData = await getUserDataFromDB()

  const { information, skills, interests } = userData

  const { text } = await generateText({
    model: ollama("llama3.2:1b"),
    prompt: getCoverLetterPrompt(
      interests,
      skills,
      information,
      jobDescription
    ),
  })

  return text
}
