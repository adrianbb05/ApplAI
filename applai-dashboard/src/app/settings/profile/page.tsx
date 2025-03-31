import ProfileSettings from "@/app/settings/profile/components/ProfileSettings"
import UserDelete from "@/app/settings/profile/components/UserDelete"

export default function Page() {
  return (
    <>
      <div className={"gap-15 m-20 flex w-[1000px] flex-col"}>
        <ProfileSettings />
        <UserDelete />
      </div>
    </>
  )
}
