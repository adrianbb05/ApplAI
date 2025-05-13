"use client"

import { EditorContent, useEditor } from "@tiptap/react"
import Document from "@tiptap/extension-document"
import Paragraph from "@tiptap/extension-paragraph"
import Text from "@tiptap/extension-text"
import React from "react"

type Prop = {
  content: string
  setContentAction: React.Dispatch<React.SetStateAction<string>>
}

export function TextEditor({ content, setContentAction }: Prop) {
  const editor = useEditor({
    extensions: [Document, Paragraph, Text],
    content: content,
    immediatelyRender: false, // needed to avoid tiptap trying to render the content before it is set
    onUpdate: ({ editor }) => {
      setContentAction(editor.getText())
    },
  })

  return (
    <>
      <EditorContent
        editor={editor}
        className="h-100 overflow-y-scroll rounded border border-gray-300 p-2"
      />
    </>
  )
}
