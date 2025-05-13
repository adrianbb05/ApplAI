import { ReactNode } from "react"

type StepListProps = {
  steps: ReactNode[]
}

export function StepList({ steps }: StepListProps) {
  return (
    <ol className="mb-4 list-inside list-decimal">
      {steps.map((step, index) => (
        <li key={index}>{step}</li>
      ))}
    </ol>
  )
}
