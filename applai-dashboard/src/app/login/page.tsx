import { signInWithGithub, signOut } from "./actions"
import Button from "@/components/Button"
import Image from "next/image"

export default function LoginPage() {
  return (
    <>
      <Button onClick={signInWithGithub}>
        <Image
          src="/github.svg"
          alt="GitHub Logo"
          width={20}
          height={20}
          className="mr-2"
        />
        Sign in with GitHub
      </Button>
      <button onClick={signOut}>SignOut</button>
    </>
  )
}
