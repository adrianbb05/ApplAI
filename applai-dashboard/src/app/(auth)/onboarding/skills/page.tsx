"use client"

import { useUserStore } from "@/lib/store"

export default function Page() {
  const { user } = useUserStore()

  return (
    <>
      <h1>{user?.id}</h1>
      <h2>{user?.information?.email}</h2>
    </>
  )
}
