"use server"

import { InferInsertModel } from "drizzle-orm"
import { skills, userSkillIdRelations } from "@lib/drizzle/schema"
import { db } from "@lib/drizzle/client"
import { createClient } from "@lib/supabase/server"

export type Skill = InferInsertModel<typeof skills>

export async function addSkills(newSkills: Skill[]) {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  const savedSkills = await Promise.all(
    newSkills.map(async (newSkill) => {
      const savedSkill = await db.insert(skills).values(newSkill).returning()
      return { userId: data.user.id, skillId: savedSkill[0].id }
    })
  )

  await Promise.all(
    savedSkills.map((savedSkill) =>
      db.insert(userSkillIdRelations).values(savedSkill).returning()
    )
  )
}
