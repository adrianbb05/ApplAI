import { EditorContent, useEditor } from "@tiptap/react"
import Document from "@tiptap/extension-document"
import Paragraph from "@tiptap/extension-paragraph"
import Text from "@tiptap/extension-text"
import React, { FormEvent } from "react"

type Prop = {
  content: string
  setContent: React.Dispatch<React.SetStateAction<string>>
}

export function TextEditor({ content, setContent }: Prop) {
  const editor = useEditor({
    extensions: [Document, Paragraph, Text],
    content: content,
  })

  // Add on change method
  return (
    <>
      <EditorContent editor={editor} />
    </>
  )
}
