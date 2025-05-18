import { ReactNode } from "react"
import { geistMono } from "@styles/fonts"

interface PageHeaderProps {
  title: string
  children?: ReactNode
}

export function PageHeader({ title, children }: PageHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className={`${geistMono.className} font-bold} text-3xl`}>{title}</h1>
      {children}
    </div>
  )
}
