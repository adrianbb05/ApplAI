"use client"

import { useEffect } from "react"
import { useUserStore } from "@/lib/store"
import { getUserDataFromDB } from "@services/db/personalInformationService"

export function InitializeUser() {
  const { setUser } = useUserStore()

  useEffect(() => {
    getUserDataFromDB().then((user) => setUser(user))
  }, [setUser])

  return <></>
}
