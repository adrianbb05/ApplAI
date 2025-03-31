"use server"

import { db } from "@lib/drizzle/client"
import { createClient } from "@lib/supabase/server"
import { profile } from "@lib/drizzle/schema"
import { eq } from "drizzle-orm"

export async function deleteUserService() {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  await db.transaction(async (tx) => {
    // Delete user profile
    await tx.delete(profile).where(eq(profile.id, userData.id))

    // Delete user from authentication
    // TODO: make this work
    const { error: deleteError } = await supabase.auth.admin.deleteUser(
      userData.id
    )
    if (deleteError) {
      console.error("Error details:", deleteError)
      throw new Error(
        `Failed to delete user from authentication: ${deleteError.message}`
      )
    }
  })
}
