import { createBrowserClient } from "@supabase/ssr"
import { env } from "@config/env"

export function createClient() {
  return createBrowserClient(
    env.DATABASE_URL!,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
