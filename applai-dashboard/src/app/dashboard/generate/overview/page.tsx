import { geistMono } from "@styles/fonts"
import { GeneratedCoverLetter } from "@/app/dashboard/generate/overview/component/GeneratedCoverLetter"

export default function Page() {
  return (
    <div className="m-20 flex flex-col gap-4 ">
      <h1 className={`text-3xl font-bold ${geistMono.className}`}>
        Generated Cover letter
      </h1>
      <GeneratedCoverLetter />
    </div>
  )
}
