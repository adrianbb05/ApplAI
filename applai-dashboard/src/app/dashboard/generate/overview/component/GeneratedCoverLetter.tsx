import { getCoverLetterById } from "@services/documentGenerationService"
import { geistMono } from "@styles/fonts"

type Props = {
  coverLetterId: string
}

export async function GeneratedCoverLetter({ coverLetterId }: Props) {
  if (!coverLetterId) {
    return (
      <>
        <p>No Cover Letter Found</p>
      </>
    )
  }

  const generatedDocumentResponse: any = await getCoverLetterById(coverLetterId)
  return (
    <div className={`${geistMono.className}`}>
      {generatedDocumentResponse[0].generatedDocument.content}
    </div>
  )
}
