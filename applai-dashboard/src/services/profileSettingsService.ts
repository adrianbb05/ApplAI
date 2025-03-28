"use server"

import { UserProfile } from "@lib/store"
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

export async function updateSkills(user: UserProfile) {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  if (!user.skills || !Array.isArray(user.skills)) {
    throw new Error("Invalid skills data")
  }

  const userSkills = user.skills

  await db.transaction(async (tx) => {
    // First, delete all existing relations for this user
    await tx
      .delete(userSkillIdRelations)
      .where(eq(userSkillIdRelations.userId, userData.id))

    // Get or create skills and their IDs
    const skillIds = await Promise.all(
      userSkills.map(async (skillName) => {
        const existingSkill = await tx
          .select()
          .from(skills)
          .where(eq(skills.skillName, skillName))
          .limit(1)

        if (existingSkill.length > 0) {
          return existingSkill[0].id
        }

        const [newSkill] = await tx
          .insert(skills)
          .values({ skillName })
          .returning()
        return newSkill.id
      })
    )

    // Create new relations
    await tx.insert(userSkillIdRelations).values(
      skillIds.map((skillId) => ({
        userId: userData.id,
        skillId,
      }))
    )
  })
}

export async function updateInterests(user: UserProfile) {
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

  const userInterests = user.interests

  await db.transaction(async (tx) => {
    // First, delete all existing relations for this user
    await tx
      .delete(userInterestIdRelations)
      .where(eq(userInterestIdRelations.userId, userData.id))

    // Get or create interests and their IDs
    const interestIds = await Promise.all(
      userInterests.map(async (interestName) => {
        const existingInterest = await tx
          .select()
          .from(interests)
          .where(eq(interests.interestName, interestName))
          .limit(1)

        if (existingInterest.length > 0) {
          return existingInterest[0].id
        }

        const [newInterest] = await tx
          .insert(interests)
          .values({ interestName })
          .returning()
        return newInterest.id
      })
    )

    // Create new relations
    await tx.insert(userInterestIdRelations).values(
      interestIds.map((interestId) => ({
        userId: userData.id,
        interestId,
      }))
    )
  })
}

export async function updatePersonalInformation(user: UserProfile) {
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

    const userInformation = user.information

    if (userInformation) {
      // Update existing address
      await tx
        .update(address)
        .set({
          street: userInformation.street,
          postalCode: userInformation.zipCode,
          city: userInformation.city,
          country: userInformation.country,
        })
        .where(eq(address.id, currentProfile[0].addressId))

      // Update profile
      await tx
        .update(profile)
        .set({
          firstName: userInformation.firstName,
          lastName: userInformation.lastName,
          email: userInformation.email,
          phoneNumber: userInformation.phone,
        })
        .where(eq(profile.id, currentUser.id))
    } else {
      throw new Error("User Information not found")
    }
  })
}
