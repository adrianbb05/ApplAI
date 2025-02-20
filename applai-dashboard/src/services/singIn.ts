import { createClient } from "@lib/supabase/client"

export async function singInWithOAuth() {
  const supabase = createClient()
  await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: `https://wduxtwtsjnnlmdvkfbff.supabase.co/auth/v1/callback`,
    },
  })
}
