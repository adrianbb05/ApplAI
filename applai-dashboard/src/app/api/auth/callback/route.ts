"use server"

import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { env } from "@/config/env"
import { db } from "@/lib/drizzle/client"
import { profile } from "@/lib/drizzle/schema"
import { eq, lt, gte, ne } from "drizzle-orm"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/onboarding/personal-information"

  if (code) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.exchangeCodeForSession(code)

    let redirectPath = "/"

    if (!error) {
      const result = await db
        .select()
        .from(profile)
        .where(eq(profile.id, data.user.id))
        .limit(1)

      const userProfile = result[0] || null

      if (!userProfile || !userProfile.onboardingCompleted) {
        redirectPath = "/onboarding/personal-information"
      } else {
        redirectPath = "/private"
      }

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
