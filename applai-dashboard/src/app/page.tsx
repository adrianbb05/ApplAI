'use client'

import { singInWithOAuth } from "@services/singIn";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">ApplAI</h1>
      <button onClick={() => singInWithOAuth()}>Sign in with GitHub</button>
    </>
  )
}
