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

  // TODO: handle saving and showing json in db
  const { text } = await generateText({
    model: ollama("llama3.2:1b"),
    system:
      "You are an AI language model specialized in generating professional cover letters. " +
      "Your task is to create a personalized cover letter based on the user's provided information. " +
      "The cover letter should be well-structured, engaging, and tailored to the job description. " +
      "Make sure the tone is professional yet approachable, and the content is concise and relevant to the job description." +
      "Output only the cover letter itself, without any introductory text." +
      "Output the result in the following strict JSON format only:\n" +
      `{
      "coverLetterTitle": string,
      "coverLetterContent": string
      }`,
    prompt: getCoverLetterPrompt(
      interests,
      skills,
      information,
      jobDescription
    ),
  })

  return text
}
