"use server"

import { PersonalInfo, UserProfile } from "@lib/store"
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
import { and, eq, inArray } from "drizzle-orm"

export async function updateSkills(user: UserProfile) {
  try {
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

    // Get current skills from DB
    const currentSkills = await db
      .select({
        skillName: skills.skillName,
      })
      .from(skills)
      .innerJoin(
        userSkillIdRelations,
        eq(skills.id, userSkillIdRelations.skillId)
      )
      .where(eq(userSkillIdRelations.userId, userData.id))

    const currentSkillNames = currentSkills.map((skill) => skill.skillName)
    const newSkillNames = user.skills

    // Calculate differences
    const skillsToAdd = newSkillNames.filter(
      (skill) => !currentSkillNames.includes(skill)
    )
    const skillsToRemove = currentSkillNames
      .filter((skill) => skill !== null)
      .filter((skill) => !newSkillNames.includes(skill))

    if (skillsToAdd.length === 0 && skillsToRemove.length === 0) {
      return true
    }

    await db.transaction(async (tx) => {
      if (skillsToRemove.length > 0) {
        const skillsToRemoveIds = await tx
          .select()
          .from(skills)
          .where(inArray(skills.skillName, skillsToRemove))

        await tx.delete(userSkillIdRelations).where(
          and(
            eq(userSkillIdRelations.userId, userData.id),
            inArray(
              userSkillIdRelations.skillId,
              skillsToRemoveIds.map((s) => s.id)
            )
          )
        )
      }

      if (skillsToAdd.length > 0) {
        const skillIds = await Promise.all(
          skillsToAdd.map(async (skillName) => {
            const [existingSkill] = await tx
              .select()
              .from(skills)
              .where(eq(skills.skillName, skillName))
              .limit(1)

            if (existingSkill) {
              return existingSkill.id
            }

            const [newSkill] = await tx
              .insert(skills)
              .values({ skillName })
              .returning()
            return newSkill.id
          })
        )

        await tx.insert(userSkillIdRelations).values(
          skillIds.map((skillId) => ({
            userId: userData.id,
            skillId,
          }))
        )
      }
    })
    return true
  } catch (error) {
    return false
  }
}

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

export async function updatePersonalInformation(user: UserProfile) {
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
    return true
  } catch (error) {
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
