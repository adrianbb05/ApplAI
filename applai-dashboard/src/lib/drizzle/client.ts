import { env } from "@/src/config/env";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const sql = postgres(env.DATABASE_URL, { ssl: "require" });
export const db = drizzle(sql);
