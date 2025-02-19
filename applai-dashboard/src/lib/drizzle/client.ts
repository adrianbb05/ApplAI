import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { users } from "@lib/drizzle/schema"
import { env } from "@config/env"

// Disable prefetch as it is not supported for "Transaction" pool mode
const client = postgres(env.DATABASE_URL, { prepare: false })
const db = drizzle(client)

export const allUsers = await db.select().from(users)
