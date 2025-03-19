"use client"

import PersonalInformation from "@/app/settings/profile/components/PersonalInformation"
import Skills from "@/app/settings/profile/components/Skills"
import Interests from "@/app/settings/profile/components/Interests";

export default function UpdateProfile() {
  return (
    <>
      <div className={"flex w-[1000px] flex-col gap-12"}>
        <PersonalInformation />
        <Skills />
        <Interests />
      </div>
    </>
  )
}
