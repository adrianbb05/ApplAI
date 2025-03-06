"use client"

import React, { useState } from "react"
import { redirect } from "next/navigation"
import { addSkills } from "@services/skillsService"

export default function SkillsInput() {
  const [skills, setSkills] = useState([])

  const handleSubmit = () => {
    addSkills(skills).then((res) => {
      if (res) {
        redirect("/profile/interests")
      }
    })
  }

  return (
    <>
      <h1>Skills Input redirect works</h1>
      <button type="submit" onSubmit={handleSubmit}></button>
    </>
  )
}
