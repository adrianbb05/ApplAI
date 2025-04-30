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

  const createdDocument = await db
    .insert(generatedDocuments)
    .values({
      userId: userData.id,
      generatedDocument: JSON.stringify({ content: text }),
    })
    .returning({ id: generatedDocuments.id })
  return createdDocument[0].id
}

export async function updateCoverLetterById(
  id: string | undefined,
  content: string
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
    .update(generatedDocuments)
    .set({
      generatedDocument: content,
    })
    .where(
      and(
        eq(generatedDocuments.userId, userData.id),
        eq(generatedDocuments.id, id)
      )
    )
}

export type CoverLetterResponse = {
  creationDate: Date | null
  generatedDocument: any
  id: string
  userId: string | null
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
