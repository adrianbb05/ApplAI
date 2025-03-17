import { predefinedSkills } from "@/lib/constants/skills"
import Header from "../components/Header"
import AllCustomSkills from "./components/All-Custom-Skills"
import CustomSkillInput from "./components/Custom-Skill-Input"
import SkillSelectionBadge from "./components/Skill-Selection-Badge"
import SkillsNavigation from "./components/Skills-Navigation"

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Skills">
          Showcase your expertise by adding skills to your profile.<br></br>
          We recommend selecting at least five key skills to help managers
          understand your strengths.
        </Header>

        <CustomSkillInput />

        <div className="mt-4 flex h-fit w-[800px] flex-row flex-wrap gap-2">
          {predefinedSkills.map((skillTitle) => (
            <SkillSelectionBadge key={`${skillTitle}_predefined_skill`}>
              {skillTitle}
            </SkillSelectionBadge>
          ))}
          <AllCustomSkills />
        </div>
      </div>

      <SkillsNavigation />
    </div>
  )
}
