import { geistMono } from "@styles/fonts"
import { Content } from "@/app/dashboard/overview/coverLetter/component/Content"

export default function Page({
  searchParams,
}: {
  searchParams: { coverLetterId?: string }
}) {
  const coverLetterId = searchParams.coverLetterId

  return (
    <div className="m-20 flex flex-col gap-4 ">
      <h1 className={`text-3xl font-bold ${geistMono.className}`}>
        Generated Cover letter
      </h1>
      <Content coverLetterId={coverLetterId} />
    </div>
  )
}
