"use client"

import { usePathname } from "next/navigation"
import StepperItem from "./Stepper-Item"

export default function VerticalStepper() {
  const pathname = usePathname()

  const steps = [
    {
      title: "Personal Information",
      path: "/onboarding/personal-information",
    },
    {
      title: "Skills",
      path: "/onboarding/skills",
    },
    {
      title: "Interests",
      path: "/onboarding/interests",
    },
  ]

  const currentStepIndex = steps.findIndex((step) => pathname === step.path)

  return (
    <div className="flex h-fit w-max flex-col">
      {steps.map((step, index) => (
        <div
          className="flex h-fit flex-row items-end gap-2"
          key={`${step.title}_step_item`}
        >
          <StepperItem
            index={index}
            title={step.title}
            path={step.path}
            isActive={index <= currentStepIndex}
          />
        </div>
      ))}
    </div>
  )
}
