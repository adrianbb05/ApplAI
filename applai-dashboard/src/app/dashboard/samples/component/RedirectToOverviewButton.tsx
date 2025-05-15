"use client"

import { Button } from "@components/ui/button"
import { redirect } from "next/navigation"

export function RedirectToOverviewButton() {
  const handleClick = () => {
    redirect("/dashboard/settings/samples")
  }
  return (
    <Button variant="secondary" className=" mt-6" onClick={handleClick}>
      Go to samples overview
    </Button>
  )
}
