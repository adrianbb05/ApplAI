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
    console.error("Error updating personal information field:", error)
    return false
  }
}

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
