"use client"
import { useUserStore } from "@/lib/store"

export default function DisplayUserData() {
  const { user } = useUserStore()
  return (
    <div>
      <h1>User Information</h1>
      <div className="w-90 flex flex-col gap-2">
        <div className="flex flex-row gap-2">
          <p>{user?.information?.firstName}</p>
          <p>{user?.information?.lastName}</p>
        </div>
        <div className="flex flex-row gap-2">
          <p>{user?.information?.firstName}</p>
          <p>{user?.information?.lastName}</p>
        </div>
        <div className="flex flex-row gap-2">
          <p>{user?.information?.firstName}</p>
          <p>{user?.information?.lastName}</p>
        </div>
        <div className="flex flex-row gap-2">
          <p>{user?.information?.firstName}</p>
          <p>{user?.information?.lastName}</p>
        </div>
      </div>
    </div>
  )
}
