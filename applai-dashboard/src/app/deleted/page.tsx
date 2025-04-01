import React from "react"

export default function Page() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
      <img width={40} src="/logo.svg" />
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-3xl font-semibold">Sorry to see you go!</h1>
        <p className="text-subtitle text-center text-sm">
          Your ApplAI account is deleted. All your Personal Data, Interests,
          Skills and <br></br> other data we have is now gone.
        </p>
      </div>
    </div>
  )
}
