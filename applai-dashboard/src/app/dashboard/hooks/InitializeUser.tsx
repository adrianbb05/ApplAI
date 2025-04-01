"use client"

import { useEffect } from "react"
import { useUserStore } from "@/lib/store"
import { getUserDataFromDB } from "@/services/profileSettingsService"

export function InitializeUser() {
  const { setUser } = useUserStore()

  useEffect(() => {
    async function fetchUserData() {
      const userData = await getUserDataFromDB()
      setUser(userData)
    }

    fetchUserData()
  }, [setUser])

  return null
}
