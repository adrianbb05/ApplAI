import Header from "../components/Header"
import SkillsNavigation from "./components/Skills-Navigation"
import DefaultSkillSelection from "@components/ui/skillSelection"

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Skills">
          Showcase your expertise by adding skills to your profile.<br></br>
          We recommend selecting at least five key skills to help managers
          understand your strengths.
        </Header>

        <DefaultSkillSelection />
      </div>

      <SkillsNavigation />
    </div>
  )
}
