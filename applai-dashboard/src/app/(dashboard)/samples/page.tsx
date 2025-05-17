import WritingSampleUploader from "@/app/(dashboard)/samples/component/WritingSampleUploader"
import { RedirectToOverviewButton } from "@/app/(dashboard)/samples/component/RedirectToOverviewButton"
import { PageHeader } from "@components/PageHeader"

export default function Page() {
  return (
    <div className="mx-10">
      <PageHeader title="Cover Letter Samples" />
      <p className="mb-6 text-gray-300">
        The Samples page lets you upload and manage your own writing samples.
        These texts are used to personalize your generated cover letters, making
        them better reflect your unique writing style.
      </p>
      <WritingSampleUploader />
      <RedirectToOverviewButton />
    </div>
  )
}
