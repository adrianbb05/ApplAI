"use client"

import { SecondTitle } from "@components/SecondTitle"
import React from "react"
import { Button } from "@components/ui/button"
import { redirect } from "next/navigation"

export function NoCoverLettersFound() {
  const handleRedirect = () => {
    redirect("/dashboard/generate")
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <SecondTitle>No cover letters found</SecondTitle>
      <p className="text-gray-500 mb-4">Create a new cover letter to get started.</p>
      <Button
        onClick={handleRedirect}
        variant="secondary"
      >
        Create Cover Letter
      </Button>
    </div>
  )
}