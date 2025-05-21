"use server"

import { createClient } from "@lib/supabase/server"
import { db } from "@lib/drizzle/client"
import { address, profile } from "@lib/drizzle/schema"
import { eq } from "drizzle-orm"

/**
 * Logs out the currently authenticated user.
 * @throws Error if the logout process fails.
 */
export async function logoutUser() {
  const supabase = await createClient()
  const { error } = await supabase.auth.signOut()

  if (error) {
    throw new Error("Unauthorized")
  }
}

/**
 * Deletes the currently authenticated user and their associated data from the database.
 * This includes the user's profile and address if available.
 * @throws Error if the user is unauthorized or if the deletion process fails.
 */
export async function deleteUser() {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  await db.transaction(async (tx) => {
    const userProfile = await tx
      .select({ addressId: profile.addressId })
      .from(profile)
      .where(eq(profile.id, userData.id))
      .then((rows) => rows[0])

    await tx.delete(profile).where(eq(profile.id, userData.id))
    if (userProfile?.addressId) {
      await tx.delete(address).where(eq(address.id, userProfile.addressId))
    }
  })
}