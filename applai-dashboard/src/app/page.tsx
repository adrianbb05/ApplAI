import Link from "next/link"

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">ApplAI</h1>
      <Link href="/login">Login</Link>
      <Link href="/settings/profile">Settings</Link>
    </>
  )
}
