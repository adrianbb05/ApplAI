import { db } from "@/lib/drizzle/client"
import { testData } from "@/lib/drizzle/schema"

export async function getAllTestData() {
  return await db.select().from(testData)
}
