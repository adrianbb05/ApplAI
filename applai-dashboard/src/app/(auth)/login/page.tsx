import { signInWithGithub } from "./actions"
import Divider from "@/components/Divider"
import { Button } from "@/components/ui/button"
import { geistMono } from "@/styles/fonts"
import Image from "next/image"

export default function Page() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="w-90 flex max-w-md flex-col items-start gap-8">
        <div className="flex flex-row items-center gap-3">
          <Image src="/logo.svg" alt="Logo" width={20} height={40} />
          <h1 className="text-2xl font-semibold">
            Appl
            <span className={`${geistMono.className}`}>AI</span>
          </h1>
        </div>
        <Divider />
        <div className="flex flex-col items-start gap-0">
          <h2 className="text-2xl font-bold">Welcome to ApplAI</h2>
          <p className="text-sm">
            Sign in with GitHub to create custom cover letters, made just for
            you!
          </p>
        </div>

        <Button variant="default" className="w-full" onClick={signInWithGithub}>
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
    </div>
  )
}
