import { geistMono } from "@/styles/fonts"
import WritingSampleUploader from "@/app/(dashboard)/samples/component/WritingSampleUploader"
import { RedirectToOverviewButton } from "@/app/(dashboard)/samples/component/RedirectToOverviewButton"

export default function Page() {
  return (
    <div className="mx-10">
      <h1 className={`mb-6 text-3xl font-bold ${geistMono.className}`}>
        Cover Letter Samples
      </h1>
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
