"use client"

import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"

export default function Page() {
  const onClick = () => {
    redirect("/login")
  }

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <p>Sorry, something went wrong with the github login</p>
        <Button variant="secondary" onClick={onClick}>
          Retry Login
        </Button>
      </div>
    </div>
  )
}
