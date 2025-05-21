"use server"

import { db } from "@lib/drizzle/client"
import { generatedDocuments } from "@lib/drizzle/schema"
import { createClient } from "@lib/supabase/server"
import { and, eq } from "drizzle-orm"
import { convertNewlinesToBreaks } from "@services/textFormatService"

interface GeneratedCoverLetter {
  coverLetterTitle: string
  coverLetterContent: string
}

export type CoverLetterResponse = {
  id: string
  creationDate: Date | null
  coverLetter: any
  userId: string | null
  coverLetterTitle: string | null
}

/**
 * Saves the generated document to the database.
 * @param jsonString - text to save in the db
 * @throws Error if the user is unauthorized or if there is an error saving the document.
 */
export async function saveGeneratedDocument(jsonString: any) {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  try {
    const generatedContentJson: GeneratedCoverLetter = JSON.parse(jsonString)
    const savedCoverLetter = await db
      .insert(generatedDocuments)
      .values({
        userId: userData.id,
        coverLetter: convertNewlinesToBreaks(
          generatedContentJson.coverLetterContent
        ),
        coverLetterTitle: generatedContentJson.coverLetterTitle,
      })
      .returning({ id: generatedDocuments.id })
    return savedCoverLetter[0]
  } catch (SyntaxError) {
    return "Error saving the cover letter"
  }
}

/**
 * Updates an existing cover letter in the database by its ID.
 * @param id - The ID of the cover letter to update.
 * @param coverLetter - The updated cover letter content.
 * @param coverLetterTitle - The updated title of the cover letter.
 * @returns The updated cover letter, a message if no changes are detected, or null if the ID is invalid.
 */
export async function updateCoverLetterById(
  id: string | undefined,
  coverLetter: string,
  coverLetterTitle: string | null | undefined
): Promise<CoverLetterResponse[] | null | string> {
  if (!id) {
    return null
  }

  const dbCoverLetter = await getCoverLetterById(id)

  if (
    !dbCoverLetter ||
    (dbCoverLetter[0].coverLetter === coverLetter &&
      dbCoverLetter[0].coverLetterTitle === coverLetterTitle)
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
      coverLetter: coverLetter,
      coverLetterTitle: coverLetterTitle,
    })
    .where(
      and(
        eq(generatedDocuments.userId, userData.id),
        eq(generatedDocuments.id, id)
      )
    )
}

/**
 * Retrieves a cover letter from the database by its ID.
 * @param id - The ID of the cover letter to retrieve.
 * @throws Error if the user is unauthorized.
 * @returns The cover letter data or null if the ID is invalid.
 */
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

export type SimpleCoverLetterResponse = Omit<CoverLetterResponse, "userId">

/**
 * Retrieves all cover letters for the authenticated user.
 * @throws Error if the user is unauthorized.
 * @returns A list of all cover letters belonging to the user.
 */
export async function getAllCoverLetters(): Promise<
  SimpleCoverLetterResponse[]
> {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  return db
    .select({
      id: generatedDocuments.id,
      coverLetter: generatedDocuments.coverLetter,
      coverLetterTitle: generatedDocuments.coverLetterTitle,
      creationDate: generatedDocuments.creationDate,
    })
    .from(generatedDocuments)
    .where(eq(generatedDocuments.userId, userData.id))
}

/**
 * Deletes a cover letter by its ID.
 * @param id - The ID of the cover letter to delete.
 * @returns A success message or an error message.
 */
export async function deleteCoverLetterById(id: string): Promise<string> {
  if (!id) {
    return "Invalid cover letter ID"
  }

  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    return "Unauthorized"
  }

  try {
    await db
      .delete(generatedDocuments)
      .where(
        and(
          eq(generatedDocuments.userId, userData.id),
          eq(generatedDocuments.id, id)
        )
      )
    return "Cover letter deleted successfully"
  } catch (err) {
    return "Error deleting the cover letter"
  }
}
