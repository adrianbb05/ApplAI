"use client"

import Divider from "@/components/Divider"
import { useUserStore } from "@/lib/store"
import DeleteUserSection from "./components/DeleteUserSection"
import PersonalInformation from "./components/PersonalInformation"

export default function Page() {
  const { user } = useUserStore()

  return (
    <>
      <div className={"flex w-full flex-col gap-6"}>
        <PersonalInformation user={user?.information} />
        <Divider direction="horizontal" />
        <DeleteUserSection />
      </div>
    </>
  )
}
