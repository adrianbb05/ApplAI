"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import DefaultItemSelection from "@/components/profile/selection/DefaultItemSelection"
import { Button } from "@/components/ui/button"
import { predefinedInterests } from "@/lib/constants/interests"
import { useUserStore } from "@/lib/store"
import { updateInterests } from "@/services/interestsService"
import { toast } from "sonner"

export default function Interests() {
  const { user } = useUserStore()

  function handleSubmit() {
    updateInterests(user!)
      .then(() => toast.success("Updated Profile"))
      .catch((err) => toast.error("Error updating Profile:", err))
  }
  return (
    <div className="flex flex-col gap-4">
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <DefaultItemSelection
        inputPlaceholder="custom interest"
        userItemsKey="interests"
        predefinedItems={predefinedInterests}
      />
      <Button variant="primary" className="mt-8" onClick={handleSubmit}>
        Save Information
      </Button>
    </div>
  )
}
