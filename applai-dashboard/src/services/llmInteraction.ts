"use server"

import { ollama } from "ollama-ai-provider"
import { generateText } from "ai"
import { CoverLetterPrompt } from "@lib/prompt/prompt"

export async function ollamaBaseCall() {
  const { text } = await generateText({
    model: ollama("llama3.2:1b"),
    prompt: CoverLetterPrompt,
  })

  return text
}
