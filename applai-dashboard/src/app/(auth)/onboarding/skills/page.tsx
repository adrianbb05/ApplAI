import Header from "@components/profile/Header"
import SkillsNavigation from "./components/Skills-Navigation"
import SkillSelection from "@components/profile/selection/SkillSelection"

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Skills">
          Showcase your expertise by adding skills to your profile.<br></br>
          We recommend selecting at least five key skills to help managers
          understand your strengths.
        </Header>

        <SkillSelection />
      </div>

      <SkillsNavigation />
    </div>
  )
}
