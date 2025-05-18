import React, { ReactNode } from "react"

interface HeaderProps {
  title: string
  children: ReactNode
}

export default function Header({ title, children }: HeaderProps) {
  return (
    <div className="mb-6 flex w-max flex-col gap-0.5">
      <h1 className="text-4xl font-semibold">{title}</h1>
      {children && <p className="text-subtitle text-sm">{children}</p>}
    </div>
  )
}
