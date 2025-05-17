import Generate from "@/app/(dashboard)/generate/component/Generate"
import React from "react"
import { PageHeader } from "@components/PageHeader"

export default function Page() {
  return (
    <div className="mx-10 flex flex-col gap-4 ">
      <div>
        <PageHeader title="Generate your Cover Letter" />
        <p>Enter Job description</p>
      </div>
      <Generate />
    </div>
  )
}
