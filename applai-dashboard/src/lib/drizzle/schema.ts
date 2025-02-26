import {
  pgTable,
  serial,
  timestamp,
  varchar,
  integer,
} from "drizzle-orm/pg-core"

export const testData = pgTable("test_database", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at"),
  testValue: varchar("test_value", { length: 256 }),
})

export const user = pgTable("user", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }),
  lastName: varchar("last_name", { length: 256 }),
  addressId: serial("address_id").references(() => address.id),
  email: varchar("email", { length: 256 }),
  phoneNumber: varchar("phone_number", { length: 256 }),
})

export const address = pgTable("address", {
  id: serial("id").primaryKey(),
  street: varchar("street", { length: 256 }),
  houseNr: integer("house_nr"),
  postalCode: integer("postal_code"),
  city: varchar("city", { length: 256 }),
})
