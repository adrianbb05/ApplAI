import { useState } from "react"

interface SkillButtonProps {
    skillName: string
}

export default function SelectionButton(props: SkillButtonProps) {
    const [isSelected, setIsSelected] = useState(false)

    const handleSelection = () => {
        setIsSelected(!isSelected)
    }

    function getSkillSelection(): string {
        if (isSelected) {
            return "-"
        }
        return "+"
    }

    return (
        <>
            <button onClick={handleSelection}>{props.skillName}{getSkillSelection()}</button>
        </>
    )
}
