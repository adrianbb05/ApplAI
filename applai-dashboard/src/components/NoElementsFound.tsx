"use client"

import { SecondTitle } from "@components/SecondTitle"
import React from "react"
import { Button } from "@components/ui/button"
import { redirect } from "next/navigation"

interface NoCoverLettersFoundParams {
  notFoundElement: string
  redirectUrl: string
}

export function NoElementsFound({
  notFoundElement,
  redirectUrl,
}: NoCoverLettersFoundParams) {
  const handleRedirect = () => {
    redirect(redirectUrl)
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <SecondTitle>No {notFoundElement}s found</SecondTitle>
      <p className="mb-4 text-gray-500">
        Create a new {notFoundElement} to get started.
      </p>
      <Button onClick={handleRedirect} variant="secondary">
        Create {notFoundElement}
      </Button>
    </div>
  )
}
