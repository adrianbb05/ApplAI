"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

import { createClient } from "@/lib/supabase/server"

export async function signInWithGithub() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: "http://localhost:3000/api/auth/callback",
    },
  })

  if (data.url) {
    redirect(data.url)
  }

  if (error) {
    redirect("/error")
  }

  revalidatePath("/", "layout")
  redirect("/")
}

export async function signOut() {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  console.log("signOut", error)

  // After signing out, redirect to login page and revalidate paths
  revalidatePath("/", "layout")
  redirect("/login")
}
