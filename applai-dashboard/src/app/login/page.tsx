import { signInWithGithub, signOut } from "./actions"

export default function LoginPage() {
  return (
    <>
      <button onClick={signInWithGithub}>GitHub</button>
      <button onClick={signOut}>SignOut</button>
    </>
  )
}
