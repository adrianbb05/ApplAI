"use server"

import { UserProfile } from "@lib/store"
import { createClient } from "@lib/supabase/server"
import { db } from "@lib/drizzle/client"
import { skills, userSkillIdRelations } from "@lib/drizzle/schema"
import { and, eq, inArray } from "drizzle-orm"

/**
 * Updates the user's skills in the database by adding new skills and removing outdated ones.
 *
 * @param user - The `UserProfile` object containing the user's updated skills.
 * @throws Error if the user is unauthorized or if the skills data is invalid.
 * @returns A boolean indicating whether the update was successful.
 */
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
