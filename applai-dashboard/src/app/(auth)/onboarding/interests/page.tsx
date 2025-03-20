import Header from "../components/Header"
import InterestsNavigation from "./components/Interests-Navigation"
import DefaultInterestSelection from "@components/ui/interestSelection"

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Interests">
          Add interests to your profile to showcase your passions. <br></br>
          We recommend selecting at least 5 relevant interests that align with
          your expertise.
        </Header>

        <DefaultInterestSelection />
      </div>

      <InterestsNavigation />
    </div>
  )
}
