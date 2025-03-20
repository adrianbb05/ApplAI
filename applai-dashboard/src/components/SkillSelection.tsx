import { predefinedSkills } from "@lib/constants/skills"
import DefaultItemSelection from "@components/user-data/Default-Selection"

export default function SkillSelection() {
  return (
    <DefaultItemSelection
      inputPlaceholder={"custom skills"}
      userItemsKey={"interests"}
      predefinedItems={predefinedSkills}
    />
  )
}
