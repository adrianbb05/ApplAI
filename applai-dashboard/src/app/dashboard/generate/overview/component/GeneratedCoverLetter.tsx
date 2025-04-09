import { getLastUserGeneratedDocument } from "@services/documentGenerationService"
import { geistMono } from "@styles/fonts"

export async function GeneratedCoverLetter() {
  const generatedDocumentResponse: any = await getLastUserGeneratedDocument()
  return (
    <div className={`${geistMono.className}`}>
      {generatedDocumentResponse[0].generatedDocument.content}
    </div>
  )
}
