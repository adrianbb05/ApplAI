"use server"

import { db } from "@lib/drizzle/client"
import { user, address } from "@lib/drizzle/schema"
import { InferInsertModel } from "drizzle-orm"

export type Address = InferInsertModel<typeof address>
export type User = InferInsertModel<typeof user>

export async function addUser(newAddress: Address, newUser: User) {
  const addedAddress = await db.insert(address).values(newAddress).returning()

  const insertedUser = await db
    .insert(user)
    .values({
      name: newUser.name,
      lastName: newUser.lastName,
      addressId: addedAddress[0].id,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
    })
    .returning()

  return insertedUser[0]
}
