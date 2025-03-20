import CustomInterestInput from "@components/ui/interests/Custom-Interest-Input"
import { predefinedInterests } from "@lib/constants/interests"
import InterestSelectionBadge from "@components/ui/interests/Interest-Selection-Badge"
import AllCustomInterests from "@components/ui/interests/All-Custom-Interests"

export default function DefaultInterestSelection() {
  return (
    <>
      <CustomInterestInput />

      <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
        {predefinedInterests.map((interestTitle) => (
          <InterestSelectionBadge key={`${interestTitle}_predefined_interest`}>
            {interestTitle}
          </InterestSelectionBadge>
        ))}
        <AllCustomInterests />
      </div>
    </>
  )
}
