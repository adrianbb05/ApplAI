import Header from "@/app/(auth)/onboarding/components/Header"
import CustomSkillInput from "@/app/(auth)/onboarding/skills/components/Custom-Skill-Input"
import { predefinedSkills } from "@lib/constants/skills"
import SkillSelectionBadge from "@/app/(auth)/onboarding/skills/components/Skill-Selection-Badge"
import AllCustomSkills from "@/app/(auth)/onboarding/skills/components/All-Custom-Skills"
import { Button } from "@components/ui/button"

export default function Skills() {
  return (
    <div>
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <CustomSkillInput />
      <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
        {predefinedSkills.map((skillTitle) => (
          <SkillSelectionBadge key={`${skillTitle}_predefined_skill`}>
            {skillTitle}
          </SkillSelectionBadge>
        ))}
        <AllCustomSkills />
      </div>
      <Button variant="primary">Submit</Button>
    </div>
  )
}
