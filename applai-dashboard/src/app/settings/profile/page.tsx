import UserForm from "@/app/(auth)/onboarding/personal-information/components/User-Form"
import { predefinedSkills } from "@lib/constants/skills"
import SkillSelectionBadge from "@/app/(auth)/onboarding/skills/components/Skill-Selection-Badge"
import AllCustomSkills from "@/app/(auth)/onboarding/skills/components/All-Custom-Skills"
import CustomSkillInput from "@/app/(auth)/onboarding/skills/components/Custom-Skill-Input"
import CustomInterestInput from "@/app/(auth)/onboarding/interests/components/Custom-Interest-Input"
import { predefinedInterests } from "@lib/constants/interests"
import InterestSelectionBadge from "@/app/(auth)/onboarding/interests/components/Interest-Selection-Badge"
import AllCustomInterests from "@/app/(auth)/onboarding/interests/components/All-Custom-Interests"
import { Button } from "@components/ui/button"

export default function UpdateProfile() {
  return (
    <>
      <div>
        <UserForm />
        <Button variant="primary">Submit</Button>
      </div>
      <div>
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
      <div>
        <CustomInterestInput />
        <div className="mt-4 flex h-fit w-full flex-row flex-wrap gap-2">
          {predefinedInterests.map((interestTitle) => (
            <InterestSelectionBadge
              key={`${interestTitle}_predefined_interest`}
            >
              {interestTitle}
            </InterestSelectionBadge>
          ))}
          <AllCustomInterests />
        </div>
        <Button variant="primary">Submit</Button>
      </div>
    </>
  )
}
