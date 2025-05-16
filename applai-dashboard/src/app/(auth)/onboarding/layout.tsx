import { geistMono } from "@/styles/fonts"
import VerticalStepper from "./components/Vertical-Stepper"
import { ReactNode } from "react"

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <main className="flex h-screen w-screen flex-row justify-center gap-12 px-52 py-28">
      <div className="flex w-[1000px] flex-row gap-12">
        <div className="flex h-fit flex-col gap-2.5">
          <p className={`${geistMono.className} text-white`}>Steps</p>
          <VerticalStepper />
        </div>
        <div className="h-full w-full">{children}</div>
      </div>
    </main>
  )
}
