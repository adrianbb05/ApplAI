import { CopyButton } from "@components/CopyButton"

interface CopyBlockParams {
  textToCopy: string
}

export function CopyBlock({ textToCopy }: CopyBlockParams) {
  return (
    <pre className="relative mt-2 rounded p-2">
      <code>{textToCopy}</code>
      <div className="absolute right-2 top-2">
        <CopyButton textToCopy={textToCopy} />
      </div>
    </pre>
  )
}
