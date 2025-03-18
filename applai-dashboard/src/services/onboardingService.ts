"use server"

import { UserProfile } from "@/lib/store"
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

export async function finishUserOnboarding(user: UserProfile) {
  if (!user.id || !user.information || !user.skills || !user.interests) {
    throw new Error("Missing Required Fields")
  }

  const savedAddress = await db
    .insert(address)
    .values({
      street: user.information.street,
      postalCode: user.information.zipCode,
      city: user.information.city,
      country: user.information.country,
    })
    .returning()

  await db
    .update(profile)
    .set({
      firstName: user.information.firstName,
      lastName: user.information.lastName,
      addressId: savedAddress[0].id,
      email: user.information.email,
      phoneNumber: user.information.phone,
      onboardingCompleted: new Date(),
    })
    .where(eq(profile.id, user.id))
    .returning()

  await Promise.all(
    user.interests.map(async (interestName) => {
      const savedInterest = await db
        .insert(interests)
        .values({ interestName })
        .returning()

      return await db
        .insert(userInterestIdRelations)
        .values({
          userId: user.id,
          interestId: savedInterest[0].id,
        })
        .returning()
    })
  )

  await Promise.all(
    user.skills.map(async (skillName) => {
      const savedSkill = await db
        .insert(skills)
        .values({ skillName })
        .returning()

      return await db
        .insert(userSkillIdRelations)
        .values({
          userId: user.id,
          skillId: savedSkill[0].id,
        })
        .returning()
    })
  )
}
