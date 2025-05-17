import { ReactNode } from "react"

interface PageHeaderProps {
  title: string
  children?: ReactNode
}
export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold">{title}</h1>
      {children}
    </div>
  )
}
