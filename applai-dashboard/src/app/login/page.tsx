import { signInWithGithub, signOut } from "./actions"
import Button from "@/components/Button"
import Divider from "@/components/Divider"
import Image from "next/image"

export default function LoginPage() {
  return (
    <div className="w-90 flex h-screen flex-col items-center justify-center gap-8">
      <Divider />
      <div className="flex flex-col items-start gap-4">
        <h2>Welcome to ApplAI</h2>
        <p>
          Sign in with GitHub to instantly generate personalized cover letters
          with AI.
        </p>
      </div>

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
      <Divider />
      <p className="text-monochrome-50/80 w-full text-sm">
        By signing up, you agree to the{" "}
        <span className="decoration-monochrome-50/40 hover:decoration-monochrome-50 hover:text-monochrome-50 cursor-pointer underline decoration-1 underline-offset-4 transition-all duration-300">
          Terms of Service
        </span>{" "}
        and{" "}
        <span className="decoration-monochrome-50/40 hover:decoration-monochrome-50 hover:text-monochrome-50 cursor-pointer underline decoration-1 underline-offset-4 transition-all duration-300">
          Privacy Policy
        </span>
        .
      </p>
    </div>
  )
}
