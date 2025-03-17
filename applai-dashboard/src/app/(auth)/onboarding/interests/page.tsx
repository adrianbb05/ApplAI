import { predefinedInterests } from "@/lib/constants/interests"
import Header from "../components/Header"
import AllCustomInterests from "./components/All-Custom-Interests"
import CustomInterestInput from "./components/Custom-Interest-Input"
import InterestSelectionBadge from "./components/Interest-Selection-Badge"
import InterestsNavigation from "./components/Interests-Navigation"

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Interests">
          Add interests to your profile to showcase your passions. <br></br>
          We recommend selecting at least 5 relevant interests that align with
          your expertise.
        </Header>

        <CustomInterestInput />

        <div className="mt-4 flex h-fit w-[800px] flex-row flex-wrap gap-2">
          {predefinedInterests.map((interestTitle) => (
            <InterestSelectionBadge
              key={`${interestTitle}_predefined_interest`}
            >
              {interestTitle}
            </InterestSelectionBadge>
          ))}
          <AllCustomInterests />
        </div>
      </div>

      <InterestsNavigation />
    </div>
  )
}
