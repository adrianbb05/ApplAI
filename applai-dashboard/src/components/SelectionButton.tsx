import { useState } from "react"

interface SkillButtonProps {
  skillName: string
  initialSelected?: boolean
  onSelectionChange?: (skillName: string, isSelected: boolean) => void
}

export default function SelectionButton(props: SkillButtonProps) {
  const [isSelected, setIsSelected] = useState(props.initialSelected || false)

  const handleSelection = (e: React.MouseEvent) => {
    // Prevent any default behavior or event bubbling that might trigger form submission
    e.preventDefault()
    e.stopPropagation()

    const newState = !isSelected
    setIsSelected(newState)
    if (props.onSelectionChange) {
      props.onSelectionChange(props.skillName, newState)
    }
  }

  return (
    <button
      type="button" // Explicitly set button type to prevent form submission
      className={`m-1 rounded-md px-4 py-2 transition-colors ${isSelected ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}
      onClick={handleSelection}
    >
      {props.skillName} {isSelected ? "✓" : "+"}
    </button>
  )
}
