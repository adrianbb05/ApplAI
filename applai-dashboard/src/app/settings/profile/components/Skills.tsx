import Header from "@/app/(auth)/onboarding/components/Header"
import { Button } from "@components/ui/button"
import SkillSelection from "@components/SkillSelection"

export default function Skills() {
  return (
    <div>
      <Header title={"Update Skills"}>Update the User Skills</Header>
      <SkillSelection />
      <Button variant="primary">Submit</Button>
    </div>
  )
}
