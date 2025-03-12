import {
  pgTable,
  serial,
  timestamp,
  varchar,
  integer,
  uuid,
} from "drizzle-orm/pg-core"

export const testData = pgTable("test_database", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at"),
  testValue: varchar("test_value", { length: 256 }),
})

export const profile = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  firstName: varchar("first_name", { length: 256 }),
  lastName: varchar("last_name", { length: 256 }),
  addressId: integer("address_id").references(() => address.id),
  email: varchar("email", { length: 256 }),
  phoneNumber: varchar("phone_number", { length: 256 }),
})

export const address = pgTable("addresses", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  street: varchar("street_and_house_nr", { length: 256 }),
  postalCode: varchar("postal_code"),
  city: varchar("city", { length: 256 }),
  country: varchar("country", { length: 256 }),
})

export const skills = pgTable("skills", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  skillName: varchar("skill", { length: 256 }),
})

export const userSkillIdRelations = pgTable("user_skill_id_relation", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  userId: integer("user_id").references(() => profile.id),
  skillId: integer("skill_id").references(() => skills.id),
})
