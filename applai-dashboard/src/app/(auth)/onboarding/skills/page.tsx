import Header from "../components/Header"
import AllCustomSkills from "./components/All-Custom-Skills"
import SkillSelectionBadge from "./components/Skill-Selection-Badge"
import SkillsContinueButton from "./components/Skills-Continue-Button"
import CustomSkillInput from "./components/Custom-Skill-Input"
import { predefinedSkills } from "@/lib/constants/skills"

export default function Page() {
  return (
    <>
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

      <SkillsContinueButton />
    </>
  )
}
