"use client"

import { geistMono } from "@styles/fonts"

type Props = {
  content: string
}

export function GeneratedCoverLetter({ content }: Props) {
  if (!content) {
    return (
      <>
        <p>No Cover Letter Found</p>
      </>
    )
  }

  return <div className={`${geistMono.className}`}>{content}</div>
}
