"use client"

import { Button } from "@components/ui/button"
import { Input } from "@components/ui/input"

export default function CoverLetter() {
  return (
    <div className="flex w-full flex-col items-start justify-between">
      <Input
        id="job-description"
        className="mb-4 h-[200px] w-[400px]"
        type="text"
        placeholder="Job Description"
      />
      <Button className="w-[200px]" type="submit" variant="primary">
        Generate Cover Letter
      </Button>
    </div>
  )
}
