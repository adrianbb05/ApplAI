"use server"

import { db } from "@lib/drizzle/client"
import { profile, address } from "@lib/drizzle/schema"
import { eq, InferInsertModel } from "drizzle-orm"
import { createClient } from "@lib/supabase/server"

export type Address = InferInsertModel<typeof address>
export type Profile = InferInsertModel<typeof profile>

export async function addUser(newAddress: Address, newProfile: Profile) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  const addedAddress = await db.insert(address).values(newAddress).returning()

  newProfile.addressId = addedAddress[0].id

  const updated = await db
    .update(profile)
    .set(newProfile)
    .where(eq(profile.id, data.user.id))
    .returning()

  return updated[0]
}
