"use server"

import { db } from "@lib/drizzle/client"
import { samples, userSampleIdRelations } from "@lib/drizzle/schema"
import { createClient } from "@lib/supabase/server"
import { and, eq, inArray } from "drizzle-orm"
import { SampleResponse } from "@/app/(dashboard)/settings/samples/components/SamplesGrid"

export interface SaveResponse {
  success: boolean
  message: string
}

/**
 * Saves a sample to the database with the provided text and title.
 *
 * @param text - The content of the sample to save.
 * @param title - The title of the sample.
 * @returns A `SaveResponse` object containing the success status and a message.
 * @throws Error if the user is unauthorized or if the save operation fails.
 */
export async function saveSample(
  text: string,
  title: string
): Promise<SaveResponse> {
  try {
    const supabase = await createClient()
    const {
      data: { user: userData },
      error,
    } = await supabase.auth.getUser()

    if (error || !userData) {
      return { success: false, message: "Unauthorized" }
    }

    if (!title) {
      return { success: false, message: "No title provided" }
    }

    if (!text) {
      return { success: false, message: "No sample text provided" }
    }

    const [sample] = await db
      .insert(samples)
      .values({
        sampleTitle: title,
        sample: text,
      })
      .returning({ id: samples.id })

    await db.insert(userSampleIdRelations).values({
      userId: userData.id,
      sampleId: sample.id,
    })

    return {
      success: true,
      message: "Sample saved successfully on the Database",
    }
  } catch (err) {
    return { success: false, message: "Error saving sample" }
  }
}

/**
 * Retrieves all samples associated with the currently authenticated user.
 *
 * @returns An array of `SampleResponse` objects representing the user's samples.
 * @throws Error if the user is unauthorized or if the retrieval operation fails.
 */
export async function getSamples(): Promise<SampleResponse[]> {
  try {
    const supabase = await createClient()
    const {
      data: { user: userData },
      error,
    } = await supabase.auth.getUser()

    if (error || !userData) {
      return []
    }

    const relations = await db
      .select()
      .from(userSampleIdRelations)
      .where(eq(userSampleIdRelations.userId, userData.id))

    const sampleIds = relations
      .map((rel) => rel.sampleId)
      .filter((rel) => rel !== null)

    if (sampleIds.length === 0) return []

    const samplesList = await db
      .select()
      .from(samples)
      .where(inArray(samples.id, sampleIds))

    // Convert id to string for each sample
    return samplesList as SampleResponse[]
  } catch (err) {
    return []
  }
}

/**
 * Deletes a sample by its ID for the currently authenticated user.
 *
 * @param sampleId - The ID of the sample to delete.
 * @returns An object containing the success status and a message.
 * @throws Error if the user is unauthorized or if the delete operation fails.
 */
export async function deleteSampleById(
  sampleId: number
): Promise<{ success: boolean; message: string }> {
  if (!sampleId) {
    return { success: false, message: "Invalid sample ID" }
  }

  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    return { success: false, message: "Unauthorized" }
  }

  try {
    await db
      .delete(userSampleIdRelations)
      .where(
        and(
          eq(userSampleIdRelations.userId, userData.id),
          eq(userSampleIdRelations.sampleId, sampleId)
        )
      )

    return { success: true, message: "Sample deleted successfully" }
  } catch (err) {
    return { success: false, message: "Failed to delete sample" }
  }
}
