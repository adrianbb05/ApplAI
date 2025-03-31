import { predefinedSkills } from "@lib/constants/skills"
import DefaultItemSelection from "@components/profile/selection/DefaultItemSelection"

export default function SkillSelection() {
  return (
    <DefaultItemSelection
      inputPlaceholder={"custom skills"}
      userItemsKey={"skills"}
      predefinedItems={predefinedSkills}
    />
  )
}
