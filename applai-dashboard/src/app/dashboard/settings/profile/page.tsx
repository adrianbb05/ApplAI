import DisplayUserData from "./components/DisplayUserData"
import DeleteUserSection from "./components/DeleteUserSection"
import Divider from "@/components/Divider"

export default function Page() {
  return (
    <>
      <div className={"flex w-full flex-col gap-6"}>
        <DisplayUserData />
        <Divider direction="horizontal" />
        <DeleteUserSection />
      </div>
    </>
  )
}
