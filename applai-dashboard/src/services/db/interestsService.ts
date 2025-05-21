"use server"

import { UserProfile } from "@lib/store"
import { createClient } from "@lib/supabase/server"
import { db } from "@lib/drizzle/client"
import { interests, userInterestIdRelations } from "@lib/drizzle/schema"
import { and, eq, inArray } from "drizzle-orm"

/**
 * Updates the user's interests in the database.
 *
 * @param user - The `UserProfile` object containing the user's updated interests.
 * @throws Error if the user is unauthorized or if the interests data is invalid.
 * @returns A boolean indicating whether the update was successful.
 */
export async function updateInterests(user: UserProfile) {
  try {
    const supabase = await createClient()
    const {
      data: { user: userData },
      error,
    } = await supabase.auth.getUser()

    if (error || !userData) {
      throw new Error("Unauthorized")
    }

    if (!user.interests || !Array.isArray(user.interests)) {
      throw new Error("Invalid interests data")
    }

    // Get current interests from DB
    const currentInterests = await db
      .select({
        interestName: interests.interestName,
      })
      .from(interests)
      .innerJoin(
        userInterestIdRelations,
        eq(interests.id, userInterestIdRelations.interestId)
      )
      .where(eq(userInterestIdRelations.userId, userData.id))

    const currentInterestNames = currentInterests.map(
      (interest) => interest.interestName
    )
    const newInterestNames = user.interests

    // Calculate differences
    const interestsToAdd = newInterestNames.filter(
      (interest) => !currentInterestNames.includes(interest)
    )
    const interestsToRemove = currentInterestNames
      .filter((interest) => interest !== null)
      .filter((interest) => !newInterestNames.includes(interest))

    if (interestsToAdd.length === 0 && interestsToRemove.length === 0) {
      return true
    }

    await db.transaction(async (tx) => {
      if (interestsToRemove.length > 0) {
        const interestsToRemoveIds = await tx
          .select()
          .from(interests)
          .where(inArray(interests.interestName, interestsToRemove))

        await tx.delete(userInterestIdRelations).where(
          and(
            eq(userInterestIdRelations.userId, userData.id),
            inArray(
              userInterestIdRelations.interestId,
              interestsToRemoveIds.map((i) => i.id)
            )
          )
        )
      }

      if (interestsToAdd.length > 0) {
        const interestIds = await Promise.all(
          interestsToAdd.map(async (interestName) => {
            const [existingInterest] = await tx
              .select()
              .from(interests)
              .where(eq(interests.interestName, interestName))
              .limit(1)

            if (existingInterest) {
              return existingInterest.id
            }

            const [newInterest] = await tx
              .insert(interests)
              .values({ interestName })
              .returning()
            return newInterest.id
          })
        )

        await tx.insert(userInterestIdRelations).values(
          interestIds.map((interestId) => ({
            userId: userData.id,
            interestId,
          }))
        )
      }
    })
    return true
  } catch (error) {
    return false
  }
}
