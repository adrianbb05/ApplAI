import React from "react"
import { CoverLettersOverview } from "@/app/(dashboard)/overview/component/CoverLettersOverview"
import { PageHeader } from "@components/PageHeader"

export default function Page() {
  return (
    <div className="mx-10">
      <PageHeader title="Cover Letter overview" />
      <CoverLettersOverview />
    </div>
  )
}
