import { useSkillsStore } from "@/lib/store"

interface SkillButtonProps {
  skillName: string
  initialSelected?: boolean
}

export default function SelectionButton({
  skillName,
  initialSelected,
}: SkillButtonProps) {
  const { selectedSkills, addSkill, removeSkill } = useSkillsStore()
  const isSelected = selectedSkills.some((skill) => skill.id === skillName)

  const handleSelection = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isSelected) {
      removeSkill(skillName)
    } else {
      addSkill({ id: skillName, name: skillName })
    }
  }

  return (
    <button
      type="button"
      className={`m-1 rounded-md px-4 py-2 transition-colors ${isSelected ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}
      onClick={handleSelection}
    >
      {skillName} {isSelected ? "✓" : "+"}
    </button>
  )
}
