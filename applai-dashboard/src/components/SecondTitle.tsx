import { ReactNode } from "react"

type SecondTitleProps = {
  children: ReactNode
}

export function SecondTitle({ children }: SecondTitleProps) {
  return <h2 className="mb-2 mt-6 text-xl font-semibold">{children}</h2>
}
