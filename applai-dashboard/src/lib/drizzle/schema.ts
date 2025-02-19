import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core"

export const testData = pgTable("test_database", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at"),
  testValue: varchar("test_value", { length: 256 }),
})
