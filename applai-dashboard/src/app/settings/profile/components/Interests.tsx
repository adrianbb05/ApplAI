import Header from "@/app/(auth)/onboarding/components/Header"
import CustomInterestInput from "@components/ui/interests/Custom-Interest-Input"
import { predefinedInterests } from "@lib/constants/interests"
import InterestSelectionBadge from "@components/ui/interests/Interest-Selection-Badge"
import AllCustomInterests from "@components/ui/interests/All-Custom-Interests"
import { Button } from "@components/ui/button"

export default function Interests() {
  return (
    <div>
      <Header title={"Update Interests"}>Update the User Interests</Header>

      <CustomInterestInput />
      <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
        {predefinedInterests.map((interestTitle) => (
          <InterestSelectionBadge key={`${interestTitle}_predefined_interest`}>
            {interestTitle}
          </InterestSelectionBadge>
        ))}
        <AllCustomInterests />
      </div>

      <Button variant="primary">Submit</Button>
    </div>
  )
}
