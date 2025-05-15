"use server"

import { ollama } from "ollama-ai-provider"
import { generateText } from "ai"
import { getCoverLetterPrompt } from "@lib/ai/prompt"
import { getUserDataFromDB } from "@services/personalInformationService"
import { SYSTEM } from "@lib/ai/system"
import { LLM } from "@lib/ai/model"
import { getSamples } from "@services/sampleService"

/**
 * Generates a cover letter interacting with the {@link LLM} based on the provided job description and user data.
 * @remarks
 * The LLM model used is llama3.2:1b
 * @param jobDescription - The job description for which the cover letter is to be generated.
 * @returns the generated cover letter with it title as a json string {@link COVER_LETTER_JSON}
 */
export async function generateCoverLetter(jobDescription: string) {
  const userData = await getUserDataFromDB()
  const samples = await getSamples()

  const { information, skills, interests } = userData

  const { text: coverLetterResponse } = await generateText({
    model: ollama(LLM),
    system: SYSTEM,
    prompt: getCoverLetterPrompt(
      interests,
      skills,
      information,
      jobDescription,
      samples
    ),
  })
  console.log(coverLetterResponse)
  return coverLetterResponse
}

/**
 * Makes a call against the {@link LLM} to check if it's available.
 */
export async function checkLLMConnection() {
  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: LLM,
        prompt: "",
      }),
    })

    if (!response.ok) {
      throw new Error("LLM is not running or unavailable")
    }
  } catch (error) {
    throw new Error("LLM connection check failed")
  }
}
