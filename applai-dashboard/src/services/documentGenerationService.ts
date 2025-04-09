"use server"

import { db } from "@lib/drizzle/client"
import { generatedDocuments } from "@lib/drizzle/schema"
import { createClient } from "@lib/supabase/server"
import { desc, eq } from "drizzle-orm"

export type GeneratedDocument = typeof generatedDocuments.$inferSelect

export async function saveGeneratedDocument(text: string) {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  await db.insert(generatedDocuments).values({
    userId: userData.id,
    generatedDocument: JSON.stringify({ content: text }),
  })
}

export async function getLastUserGeneratedDocument() {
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
    .where(eq(generatedDocuments.userId, userData.id))
    .orderBy(desc(generatedDocuments.creationDate))
    .limit(1)
}
