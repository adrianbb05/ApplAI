import { geistMono } from "@styles/fonts"
import { CoverLetterDetails } from "@/app/(dashboard)/overview/coverLetter/component/CoverLetterDetails"

export default function Page({
  searchParams,
}: {
  searchParams: { coverLetterId?: string }
}) {
  const coverLetterId = searchParams.coverLetterId

  return (
    <div className="mx-10 flex flex-col gap-4 ">
      <h1 className={`text-3xl font-bold ${geistMono.className}`}>
        Generated Cover letter
      </h1>
      <CoverLetterDetails coverLetterId={coverLetterId} />
    </div>
  )
}
