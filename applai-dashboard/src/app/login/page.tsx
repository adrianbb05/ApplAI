import { signInWithGithub, signOut } from "./actions"
import Button from "@/components/Button"


export default function LoginPage() {
  return (
    <>
      <Button onClick={signInWithGithub}>GitHub</Button>
      <button onClick={signOut}>SignOut</button>
    </>
  )
}
