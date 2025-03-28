"use server"

import { UserProfile } from "@lib/store"
import { createClient } from "@lib/supabase/server"
import { db } from "@lib/drizzle/client"
import {
  interests,
  skills,
  userInterestIdRelations,
  userSkillIdRelations
} from "@lib/drizzle/schema";
import { and, eq, inArray } from "drizzle-orm"

export async function updateSkills(user: UserProfile) {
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

  const userSkills = user.skills

  await db.transaction(async (tx) => {
    // Get existing skills
    const existingSkills = await tx
      .select()
      .from(skills)
      .where(inArray(skills.skillName, userSkills))

    const skillMap = new Map(
      existingSkills.map((skill) => [skill.skillName, skill.id])
    )

    // Add new skills to the skills table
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

    // Remove deselected skills from user_skill_id_relations table
    const existingUserSkills = await tx
      .select()
      .from(userSkillIdRelations)
      .where(eq(userSkillIdRelations.userId, userData.id))

    const existingUserSkillIds = existingUserSkills
      .map((relation) => relation.skillId)
      .filter((skillId): skillId is number => skillId !== null)

    const newSkillIds = Array.from(skillMap.values())

    const skillsToRemove = existingUserSkillIds.filter(
      (skillId) => !newSkillIds.includes(skillId)
    )

    if (skillsToRemove.length > 0) {
      await Promise.all(
        skillsToRemove.map(async (skillId) => {
          await tx
            .delete(userSkillIdRelations)
            .where(
              and(
                eq(userSkillIdRelations.skillId, skillId),
                eq(userSkillIdRelations.userId, userData.id)
              )
            )
        })
      )
    }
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

  if (!user.interests) {
    throw new Error("Missing Interests")
  }

  const userInterests = user.interests

  await db.transaction(async (tx) => {
    // Get existing interests
    const existingInterests = await tx
      .select()
      .from(interests)
      .where(inArray(interests.interestName, userInterests))

    const interestMap = new Map(
      existingInterests.map((interest) => [interest.interestName, interest.id])
    )

    // Add new interests to the interests table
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

    // Remove deselected interests from user_interest_id_relations table
    const existingUserInterests = await tx
      .select()
      .from(userInterestIdRelations)
      .where(eq(userInterestIdRelations.userId, userData.id))

    const existingUserInterestIds = existingUserInterests
      .map((relation) => relation.interestId)
      .filter((interestId): interestId is number => interestId !== null)

    const newInterestIds = Array.from(interestMap.values())

    const interestsToRemove = existingUserInterestIds.filter(
      (interestId) => !newInterestIds.includes(interestId)
    )

    if (interestsToRemove.length > 0) {
      await Promise.all(
        interestsToRemove.map(async (interestId) => {
          await tx
            .delete(userInterestIdRelations)
            .where(
              and(
                eq(userInterestIdRelations.interestId, interestId),
                eq(userInterestIdRelations.userId, userData.id)
              )
            )
        })
      )
    }
  })
}
