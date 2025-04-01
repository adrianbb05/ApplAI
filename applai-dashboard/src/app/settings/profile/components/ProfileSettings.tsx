"use client"

import PersonalInformation from "@/app/settings/profile/components/PersonalInformation"
import Skills from "@/app/settings/profile/components/Skills"
import Interests from "@/app/settings/profile/components/Interests"
import { useUserStore } from "@lib/store"
import {
  getUserDataFromDB,
  updateInterests,
  updatePersonalInformation,
  updateSkills,
} from "@services/profileSettingsService"
import { useEffect, useState } from "react"
import { Button } from "@components/ui/button"
import { toast } from "sonner"

export interface ProfileSettingsProps {
  user: any
  setUser: (user: any) => void
}

export default function ProfileSettings() {
  const { user, setUser } = useUserStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAndSetUser = async () => {
      const userData = await getUserDataFromDB()
      setUser(userData)
      setLoading(false)
    }

    fetchAndSetUser()
  }, [setUser])

  if (loading) {
    return <div>Loading...</div>
  }

  const onClick = async () => {
    if (user) {
      await Promise.all([
        updateSkills(user),
        updateInterests(user),
        updatePersonalInformation(user),
      ]).then((results) => {
        if (results.some((result) => !result)) {
          toast.error("Error updating profile")
        } else {
          toast.success("Profile updated successfully.")
        }
      })
    } else {
      toast.error("Error updating profile, user is not available")
    }
  }

  return (
    <>
      <PersonalInformation user={user} setUser={setUser} />
      <Skills />
      <Interests />
      <Button variant="primary" onClick={onClick}>
        Submit
      </Button>
    </>
  )
}
