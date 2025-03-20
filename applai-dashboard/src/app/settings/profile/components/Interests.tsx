import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import InterestSelection from "@components/InterestSelection"

export default function Interests() {
  return (
    <div>
      <Header title={"Update Interests"}>Update the User Interests</Header>
      <InterestSelection />
      <Button variant="primary">Submit</Button>
    </div>
  )
}
