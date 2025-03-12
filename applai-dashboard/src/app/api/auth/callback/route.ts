import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { env } from "@/config/env"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/onboarding/personal-information"

  if (code) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // Check if this is a new user by looking up their profile
      const { data: profileData } = await supabase
        .from("profile")
        .select("firstName")
        .eq("id", data?.user?.id)
        .single()

      // If they have profile data, they've completed onboarding
      const redirectPath = profileData?.firstName
        ? "/"
        : "/onboarding/personal-information"

      const forwardedHost = request.headers.get("x-forwarded-host")
      const isLocalEnv = env.NODE_ENV === "development"

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${redirectPath}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${redirectPath}`)
      } else {
        return NextResponse.redirect(`${origin}${redirectPath}`)
      }
    }
  }

  return NextResponse.redirect(`${origin}/error`)
}
