import Header from "../components/Header"
import SkillSelectionBadge from "./components/Skill-Selection-Badge"
import SkillsContinueButton from "./components/Skills-Continue-Button"

const predefindedSkills = [
  "Communication",
  "Problem-Solving",
  "Time Management",
  "Teamwork",
  "Adaptability",
  "Technical Skills",
  "Creativity",
  "Customer Service",
  "Development",
  "UI / UX",
]

export default function Page() {
  return (
    <>
      <Header title="Skills">
        Showcase your expertise by adding skills to your profile.<br></br>
        We recommend selecting at least five key skills to help managers
        understand your strengths.
      </Header>

      <div className="flex h-fit w-[800px] flex-row flex-wrap gap-2">
        {predefindedSkills.map((skillTitle) => (
          <SkillSelectionBadge key={`${skillTitle}_predefined_skill`}>
            {skillTitle}
          </SkillSelectionBadge>
        ))}
      </div>
      <SkillsContinueButton />
    </>
  )
}
