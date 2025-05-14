import { geistMono } from "@styles/fonts"
import React from "react"
import { CoverLettersOverview } from "@/app/dashboard/overview/component/CoverLettersOverview"

export default function Page() {
  return (
    <div className="m-20">
      <h1 className={`mb-20 text-3xl font-bold ${geistMono.className}`}>
        Cover Letter Overview
      </h1>
      <CoverLettersOverview />
    </div>
  )
}
