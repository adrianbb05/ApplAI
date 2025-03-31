import Header from "../(auth)/onboarding/components/Header"
import CoverLetter from "@/app/coverletter/components/CoverLetter";

export default function Page() {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      <div>
        <Header title="Generate your Cover Letter">
          Fill out the fields below to generate your own personalized Cover
          Letter.
        </Header>

        <CoverLetter />
      </div>
    </div>
  )
}
