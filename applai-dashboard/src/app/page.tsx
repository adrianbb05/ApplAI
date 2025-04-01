import Link from "next/link"

export default function Home() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">ApplAI</h1>
      <Link href="/dashboard">Settings</Link>
    </>
  )
}
