import Divider from "@/components/Divider"
import DeleteUserSection from "./components/DeleteUserSection"
import PersonalInformation from "./components/PersonalInformation"

export default function Page() {
  return (
    <>
      <div className={"flex w-full flex-col gap-6"}>
        <PersonalInformation />
        <Divider direction="horizontal" />
        <DeleteUserSection />
      </div>
    </>
  )
}
