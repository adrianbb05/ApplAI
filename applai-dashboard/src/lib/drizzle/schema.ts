import {
  integer,
  pgTable,
  serial,
  timestamp,
  uuid,
  varchar,
  text,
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
  onboardingCompleted: timestamp("onboarding_completed"),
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
  skillName: varchar("skill", { length: 256 }).unique(),
})

export const userSkillIdRelations = pgTable("user_skill_id_relation", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  userId: uuid("user_id").references(() => profile.id),
  skillId: integer("skill_id").references(() => skills.id),
})

export const interests = pgTable("interests", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  interestName: varchar("interest", { length: 256 }).unique(),
})

export const userInterestIdRelations = pgTable("user_interest_id_relation", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  userId: uuid("user_id").references(() => profile.id),
  interestId: integer("interest_id").references(() => interests.id),
})

export const generatedDocuments = pgTable("generated_documents", {
  id: uuid("id").primaryKey().unique().defaultRandom(),
  userId: uuid("user_id").references(() => profile.id),
  coverLetter: text("cover_letter"),
  creationDate: timestamp("creation_date").defaultNow(),
  coverLetterTitle: text("cover_letter_title"),
})

export const samples = pgTable("samples", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  sampleTitle: text("sample_title").notNull(),
  sample: text("sample").notNull(),
})

export const userSampleIdRelations = pgTable("user_sample_id_relation", {
  id: integer("id").primaryKey().unique().generatedAlwaysAsIdentity(),
  userId: uuid("user_id").references(() => profile.id),
  sampleId: integer("sample_id").references(() => samples.id),
})
