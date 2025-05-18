import { CoverLetterDetails } from "@/app/(dashboard)/overview/coverLetter/component/CoverLetterDetails"
import { PageHeader } from "@components/PageHeader"

export default function Page({
  searchParams,
}: {
  searchParams: { coverLetterId?: string }
}) {
  const coverLetterId = searchParams.coverLetterId

  return (
    <div className="mx-10 flex flex-col gap-4 ">
      <PageHeader title="Generated Cover letter" />
      <CoverLetterDetails coverLetterId={coverLetterId} />
    </div>
  )
}
