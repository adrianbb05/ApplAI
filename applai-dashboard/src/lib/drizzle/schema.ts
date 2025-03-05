import {
  pgTable,
  serial,
  timestamp,
  varchar,
  integer,
  uuid,
} from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

export const testData = pgTable("test_database", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at"),
  testValue: varchar("test_value", { length: 256 }),
})

export const profile = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  name: varchar("first_name", { length: 256 }),
  lastName: varchar("last_name", { length: 256 }),
  addressId: integer("address_id").references(() => address.id),
  email: varchar("email", { length: 256 }),
  phoneNumber: varchar("phone_number", { length: 256 }),
})

export const address = pgTable("addresses", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  street: varchar("street_and_house_nr", { length: 256 }),
  postalCode: integer("postal_code"),
  city: varchar("city", { length: 256 }),
  country: varchar("country", { length: 256 }),
})
