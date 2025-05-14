import React, { useState, useRef, useEffect } from "react"

type EditableTitleProps = {
  value: string | null
  onChange: (newTitle: string) => void
}

export function EditableTitle({ value, onChange }: EditableTitleProps) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(value)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
    }
  }, [editing])

  useEffect(() => {
    setTitle(value)
  }, [value])

  const handleBlur = () => {
    setEditing(false)
    if (title !== value && title) {
      onChange(title)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      inputRef.current?.blur()
    }
  }

  return editing && title ? (
    <input
      ref={inputRef}
      className="mb-4 border-b border-gray-300 bg-transparent text-2xl font-bold focus:outline-none"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      maxLength={100}
    />
  ) : (
    <h2
      className="mb-4 cursor-pointer text-2xl font-bold"
      onClick={() => setEditing(true)}
      title="Click to edit"
    >
      {title}
    </h2>
  )
}
