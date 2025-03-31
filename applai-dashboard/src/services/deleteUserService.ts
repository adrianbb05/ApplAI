"use server"

import { db } from "@lib/drizzle/client"
import { createClient } from "@lib/supabase/server"
import { address, profile } from "@lib/drizzle/schema"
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
