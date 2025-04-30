"use client"

import Header from "@/app/(auth)/onboarding/components/Header"
import DefaultItemSelection from "@/components/profile/selection/DefaultItemSelection"
import { Button } from "@/components/ui/button"
import { predefinedSkills } from "@/lib/constants/skills"
import { useUserStore } from "@/lib/store"
import { updateSkills } from "@/services/skillsService"
import { toast } from "sonner"

export default function Skills() {
  const { user } = useUserStore()

  function handleSubmit() {
    updateSkills(user!)
      .then(() => toast.success("Updated Profile"))
      .catch((err) => toast.error("Error updateing Profile:", err))
  }

  return (
    <div className="flex flex-col gap-4">
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <DefaultItemSelection
        inputPlaceholder="custom skills"
        userItemsKey="skills"
        predefinedItems={predefinedSkills}
      />
      <Button variant="primary" className="mt-8" onClick={handleSubmit}>
        Save Information
      </Button>
    </div>
  )
}
