import { env } from "@/config/env"

export default {
  schema: "./src/lib/drizzle/schema.ts",
  out: "./src/lib/drizzle/migrations",
  driver: "pg",
  dbCredentials: {
    connectionString: env.POSTGRES_DATABASE_URL,
  },
}
