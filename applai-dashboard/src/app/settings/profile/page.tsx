import PersonalInformation from "@/app/settings/profile/components/PersonalInformation"
import Skills from "@/app/settings/profile/components/Skills"
import Interests from "@/app/settings/profile/components/Interests"

export default function UpdateProfile() {
  return (
    <>
      <div className={"gap-15 m-20 flex w-[1000px] flex-col"}>
        <PersonalInformation />
        <Skills />
        <Interests />
      </div>
    </>
  )
}
