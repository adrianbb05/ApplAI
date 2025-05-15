"use client"

import { toast } from "sonner"
import { Button } from "./ui/button"
import { ClipboardIcon } from "lucide-react"

interface CopyButtonProps {
  textToCopy: string
  className?: string
}

export function CopyButton({ textToCopy, className }: CopyButtonProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(textToCopy)
    toast.success("Copied to clipboard!")
  }

  return (
    <div className={`relative`}>
      <Button
        onClick={copyToClipboard}
        className={`flex items-center gap-2 px-3 py-1 ${className}`}
      >
        <ClipboardIcon className="h-5 w-5" />
        Copy
      </Button>
    </div>
  )
}
