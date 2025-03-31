import ProfileSettings from "@/app/settings/profile/components/ProfileSettings"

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
