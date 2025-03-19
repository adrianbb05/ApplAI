import { geistMono } from "@/styles/fonts"
import Link from "next/link"

interface StepperItemProps {
  index: number
  title: string
  path: string
  isActive: boolean
}

export default function StepperItem({
  index,
  title,
  path,
  isActive,
}: StepperItemProps) {
  return (
    <>
      {index === 0 ? (
        <svg
          width="17"
          height="17"
          viewBox="0 0 17 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${isActive ? "z-30 stroke-white" : "stroke-monochrome-400"} z-20 -mt-1.5 stroke-2`}
        >
          <path d="M1 0L1 11.9999C1 14.209 2.79086 15.9999 5 15.9999L17 15.9999" />
        </svg>
      ) : (
        <svg
          width="17"
          height="37"
          viewBox="0 0 17 37"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${isActive ? "z-20 stroke-white" : "stroke-monochrome-400"} -mt-1.5 stroke-2`}
        >
          <path d="M1 0L1 32.4999C1 34.709 2.79086 36.4999 5 36.4999L17 36.4999" />
        </svg>
      )}

      {isActive ? (
        <Link
          href={path}
          className={`-mb-2 text-sm ${geistMono.className} ${isActive ? "text-white" : "text-monochrome-400"}`}
        >
          {title}
        </Link>
      ) : (
        <p
          className={`-mb-2 text-sm ${geistMono.className} ${isActive ? "text-white" : "text-monochrome-400"}`}
        >
          {title}
        </p>
      )}
    </>
  )
}
