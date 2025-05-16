import Generate from "@/app/(dashboard)/generate/component/Generate"
import { geistMono } from "@styles/fonts"
import React from "react"

export default function Page() {
  return (
    <div className="mx-10 flex flex-col gap-4 ">
      <div>
        <h1 className={`text-3xl font-bold ${geistMono.className}`}>
          Generate your Cover Letter
        </h1>
        <p>Enter Job description</p>
      </div>
      <Generate />
    </div>
  )
}
