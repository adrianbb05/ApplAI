"use server"

import { UserProfile } from "@/lib/store"
import { createClient } from "@/lib/supabase/server"
import { db } from "@lib/drizzle/client"
import {
  address,
  interests,
  profile,
  skills,
  userInterestIdRelations,
  userSkillIdRelations,
} from "@lib/drizzle/schema"
import { cookies } from "next/headers"
import { eq, inArray } from "drizzle-orm"

export async function finishUserOnboarding(user: UserProfile) {
  const supabase = await createClient()
  const {
    data: { user: userData },
    error,
  } = await supabase.auth.getUser()

  if (error || !userData) {
    throw new Error("Unauthorized")
  }

  if (!user.skills) {
    throw new Error("Missing Skills")
  }

  if (!user.interests) {
    throw new Error("Missing Interests")
  }
  if (!user.information) {
    throw new Error("Missing Information")
  }

  const userInfo = user.information
  const userSkills = user.skills
  const userInterests = user.interests

  await db.transaction(async (tx) => {
    // Insert address
    const savedAddress = await tx
      .insert(address)
      .values({
        street: userInfo.street,
        postalCode: userInfo.zipCode,
        city: userInfo.city,
        country: userInfo.country,
      })
      .returning()

    // Update profile
    await tx
      .update(profile)
      .set({
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        addressId: savedAddress[0].id,
        email: userInfo.email,
        phoneNumber: userInfo.phone,
        onboardingCompleted: new Date(),
      })
      .where(eq(profile.id, userData.id))

    // Handle interests
    const existingInterests = await tx
      .select()
      .from(interests)
      .where(inArray(interests.interestName, userInterests))

    const interestMap = new Map(
      existingInterests.map((interest) => [interest.interestName, interest.id])
    )

    await Promise.all(
      userInterests.map(async (interestName) => {
        let interestId = interestMap.get(interestName)

        if (!interestId) {
          const newInterest = await tx
            .insert(interests)
            .values({ interestName })
            .returning()
          interestId = newInterest[0].id
          interestMap.set(interestName, interestId)
        }

        await tx
          .insert(userInterestIdRelations)
          .values({
            userId: userData.id,
            interestId,
          })
          .onConflictDoNothing()
      })
    )

    // Handle skills
    const existingSkills = await tx
      .select()
      .from(skills)
      .where(inArray(skills.skillName, userSkills))

    const skillMap = new Map(
      existingSkills.map((skill) => [skill.skillName, skill.id])
    )

    await Promise.all(
      userSkills.map(async (skillName) => {
        let skillId = skillMap.get(skillName)

        if (!skillId) {
          const newSkill = await tx
            .insert(skills)
            .values({ skillName })
            .returning()
          skillId = newSkill[0].id
          skillMap.set(skillName, skillId)
        }

        await tx
          .insert(userSkillIdRelations)
          .values({
            userId: userData.id,
            skillId,
          })
          .onConflictDoNothing()
      })
    )
  })
}
