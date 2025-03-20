import CustomSkillInput from "@components/ui/skills/Custom-Skill-Input"
import { predefinedSkills } from "@lib/constants/skills"
import SkillSelectionBadge from "@components/ui/skills/Skill-Selection-Badge"
import AllCustomSkills from "@components/ui/skills/All-Custom-Skills"

export default function DefaultSkillSelection() {
  return (
    <>
      <CustomSkillInput />

      <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
        {predefinedSkills.map((skillTitle) => (
          <SkillSelectionBadge key={`${skillTitle}_predefined_skill`}>
            {skillTitle}
          </SkillSelectionBadge>
        ))}
        <AllCustomSkills />
      </div>
    </>
  )
}
