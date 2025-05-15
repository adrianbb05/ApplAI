import Header from "@components/profile/Header"
import UserForm from "./components/User-Form"

export default function Page() {
  return (
    <>
      <Header title="Personal Information">
        Please provide your personal details to complete your profile.
      </Header>
      <UserForm />
    </>
  )
}
