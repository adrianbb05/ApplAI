import Header from "@components/profile/Header"
import { SampleOverview } from "@/app/(dashboard)/settings/samples/components/SampleOverview"

export default function Page() {
  return (
    <>
      <Header title="Sample Overview">
        View and manage your writing samples here. These samples help the AI
        better mimic your personal writing style.
      </Header>
      <SampleOverview />
    </>
  )
}
