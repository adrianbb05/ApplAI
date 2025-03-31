import Header from "@/app/(auth)/onboarding/components/Header"
import InterestSelection from "@components/InterestSelection"

export default function Interests() {
  return (
    <div>
      <Header title={"Update Interests"}>Update the User Interests</Header>
      <InterestSelection />
    </div>
  )
}
