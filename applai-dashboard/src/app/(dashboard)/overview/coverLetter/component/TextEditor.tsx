"use client"

import { EditorContent, useEditor } from "@tiptap/react"
import Document from "@tiptap/extension-document"
import Paragraph from "@tiptap/extension-paragraph"
import Text from "@tiptap/extension-text"
import HardBreak from "@tiptap/extension-hard-break"
import React from "react"
import { SimpleCoverLetterResponse } from "@services/db/coverLetterService"

type Prop = {
  content: SimpleCoverLetterResponse
  setContentAction: React.Dispatch<
    React.SetStateAction<SimpleCoverLetterResponse | undefined>
  >
}

export function TextEditor({ content, setContentAction }: Prop) {
  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      HardBreak.configure({
        HTMLAttributes: {
          class: "break-line",
        },
      }),
    ],
    content: content.coverLetter,
    onUpdate: ({ editor }) => {
      setContentAction((prev) =>
        prev ? { ...prev, coverLetter: editor.getHTML() } : prev
      )
    },
  })

  return (
    <EditorContent
      editor={editor}
      className="h-100 overflow-y-scroll rounded border border-gray-300 p-2"
    />
  )
}
