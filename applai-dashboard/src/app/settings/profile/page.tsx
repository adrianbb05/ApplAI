"use client"

import { predefinedSkills } from "@lib/constants/skills"
import SkillSelectionBadge from "@/app/(auth)/onboarding/skills/components/Skill-Selection-Badge"
import AllCustomSkills from "@/app/(auth)/onboarding/skills/components/All-Custom-Skills"
import CustomSkillInput from "@/app/(auth)/onboarding/skills/components/Custom-Skill-Input"
import CustomInterestInput from "@/app/(auth)/onboarding/interests/components/Custom-Interest-Input"
import { predefinedInterests } from "@lib/constants/interests"
import InterestSelectionBadge from "@/app/(auth)/onboarding/interests/components/Interest-Selection-Badge"
import AllCustomInterests from "@/app/(auth)/onboarding/interests/components/All-Custom-Interests"
import { Button } from "@components/ui/button"
import Header from "@/app/(auth)/onboarding/components/Header";
import { DefaultUserForm, DefaultUserFormSchema } from "@components/ui/userForm";
import { useUserStore } from "@lib/store";
import { z } from "zod";

export default function UpdateProfile() {
  const { user, setUser } = useUserStore()

  function onPersonalInformationSubmit(formData: z.infer<typeof DefaultUserFormSchema>) {
    setUser({
      information: formData,
      skills: user?.skills || [],
      interests: user?.interests || [],
    })
  }

  return (
    <>
      <div className={"flex w-[1000px] flex-col gap-12"}>
        <div>
          <Header title={"Update Personal Information"}>Update the User Information</Header>
          <DefaultUserForm onSubmit={onPersonalInformationSubmit} user={user} buttonText={"Submit"}/>
        </div>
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
        <div>
          <Header title={"Update Interests"}>Update the User Interests</Header>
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
      </div>
    </>
  )
}
