import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import DefaultSkillSelection from "@components/ui/skillSelection"

export default function Skills() {
  return (
    <div>
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <DefaultSkillSelection />
      <Button variant="primary">Submit</Button>
    </div>
  )
}
