"use server"

import { PersonalInfo } from "@lib/store"
import { createClient } from "@lib/supabase/server"
import { db } from "@lib/drizzle/client"
import {
  address,
  interests,
  profile,
  skills,
  userInterestIdRelations,
  userSkillIdRelations,
} from "@lib/drizzle/schema"
import { eq } from "drizzle-orm"
import { toast } from "sonner"

/**
 * Updates a specific field in the user's personal information in the database.
 *
 * @param field - The key of the `PersonalInfo` object representing the field to update.
 * @param value - The new value to set for the specified field.
 * @throws Error if the user is unauthorized or if the update fails.
 * @returns A boolean indicating whether the update was successful.
 */
export async function updatePersonalInformationField(
  field: keyof PersonalInfo,
  value: string
) {
  try {
    const supabase = await createClient()
    const {
      data: { user: currentUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !currentUser) {
      throw new Error("Unauthorized")
    }

    await db
      .update(profile)
      .set({ [field]: value })
      .where(eq(profile.id, currentUser.id))

    return true
  } catch (error) {
    toast.error("Error updating personal information field")
    return false
  }
}

/**
 * Updates the user's personal information, including address and profile details, in the database.
 *
 * @param user - The `PersonalInfo` object containing the updated personal information.
 * @throws Error if the user is unauthorized, if the profile address is not found, or if the user information is missing.
 * @returns A boolean indicating whether the update was successful.
 */
export async function updatePersonalInformation(user: PersonalInfo) {
  try {
    const supabase = await createClient()
    const {
      data: { user: currentUser },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !currentUser) {
      throw new Error("Unauthorized")
    }

    await db.transaction(async (tx) => {
      // Get current profile with address ID
      const currentProfile = await tx
        .select()
        .from(profile)
        .where(eq(profile.id, currentUser.id))
        .limit(1)

      if (!currentProfile[0]?.addressId) {
        throw new Error("Profile address not found")
      }

      if (user) {
        // Update existing address
        await tx
          .update(address)
          .set({
            street: user.street,
            postalCode: user.zipCode,
            city: user.city,
            country: user.country,
          })
          .where(eq(address.id, currentProfile[0].addressId))

        // Update profile
        await tx
          .update(profile)
          .set({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phoneNumber: user.phone,
          })
          .where(eq(profile.id, currentUser.id))
      } else {
        throw new Error("User Information not found")
      }
    })
    return true
  } catch (error) {
    return false
  }
}

/**
 * Retrieves the user's personal information, skills, and interests from the database.
 *
 * @throws Error if the user is unauthorized, if the user profile is not found, or if the address ID is null.
 * @returns An object containing the user's personal information, skills, and interests.
 */
export async function getUserDataFromDB() {
  const supabase = await createClient()
  const {
    data: { user: currentUser },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !currentUser) {
    throw new Error("Unauthorized")
  }

  const userId = currentUser.id

  const userProfile = await db
    .select()
    .from(profile)
    .where(eq(profile.id, userId))
    .limit(1)

  if (!userProfile.length) {
    throw new Error("User profile not found")
  }

  const addressId = userProfile[0].addressId
  if (addressId === null) {
    throw new Error("Address ID is null")
  }

  const [userAddress, userSkills, userInterests] = await Promise.all([
    db.select().from(address).where(eq(address.id, addressId)).limit(1),
    db
      .select({
        id: skills.id,
        skillName: skills.skillName,
      })
      .from(skills)
      .innerJoin(
        userSkillIdRelations,
        eq(skills.id, userSkillIdRelations.skillId)
      )
      .where(eq(userSkillIdRelations.userId, userId)),
    db
      .select({
        id: interests.id,
        interestName: interests.interestName,
      })
      .from(interests)
      .innerJoin(
        userInterestIdRelations,
        eq(interests.id, userInterestIdRelations.interestId)
      )
      .where(eq(userInterestIdRelations.userId, userId)),
  ])

  const personalInfo: PersonalInfo = {
    firstName: userProfile[0].firstName || "",
    lastName: userProfile[0].lastName || "",
    email: userProfile[0].email || "",
    phone: userProfile[0].phoneNumber || "",
    street: userAddress[0]?.street || "",
    zipCode: userAddress[0]?.postalCode || "",
    city: userAddress[0]?.city || "",
    country: userAddress[0]?.country || "",
  }

  return {
    information: personalInfo,
    skills: userSkills.map((skill) => skill.skillName || ""),
    interests: userInterests.map((interest) => interest.interestName || ""),
  }
}
