"use server"

import { db } from "@lib/drizzle/client"
import { generatedDocuments } from "@lib/drizzle/schema"
import { createClient } from "@lib/supabase/server"
import { and, eq } from "drizzle-orm"

export async function saveGeneratedDocument(text: string) {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  try {
    console.log(text);
    const generatedContentJson = JSON.parse(text)
    console.log(generatedContentJson);
    const savedCoverLetter = await db
      .insert(generatedDocuments)
      .values({
        userId: userData.id,
        coverLetter: generatedContentJson.coverLetterContent,
        coverLetterTitle: generatedContentJson.coverLetterTitle,

      })
      .returning({ id: generatedDocuments.id })

  } catch (SyntaxError) {
    throw new Error("Error parsing generated text")
  }
}

export async function updateCoverLetterById(
  id: string | undefined,
  content: string
): Promise<CoverLetterResponse[] | null | string> {
  if (!id) {
    return null
  }

  let dbCoverLetter = await getCoverLetterById(id)

  if (
    !dbCoverLetter ||
    dbCoverLetter[0].coverLetter.content === content
  ) {
    return "No changes detected"
  }

  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    return "Unauthorized"
  }

  return db
    .update(generatedDocuments)
    .set({
      coverLetter: content,
    })
    .where(
      and(
        eq(generatedDocuments.userId, userData.id),
        eq(generatedDocuments.id, id)
      )
    )
}

export type CoverLetterResponse = {
  id: string
  creationDate: Date | null
  coverLetter: any
  userId: string | null
  coverLetterTitle: string | null
}

export async function getCoverLetterById(
  id: string | undefined
): Promise<CoverLetterResponse[] | null> {
  if (!id) {
    return null
  }
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  return db
    .select()
    .from(generatedDocuments)
    .where(
      and(
        eq(generatedDocuments.userId, userData.id),
        eq(generatedDocuments.id, id)
      )
    )
    .limit(1)
}
