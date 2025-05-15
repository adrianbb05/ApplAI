"use client"
import { cn } from "@/lib/utils"
import { geistMono } from "@/styles/fonts"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

const links = [
  {
    title: "Profile",
    url: "/dashboard/settings/profile",
  },
  {
    title: "Skills",
    url: "/dashboard/settings/skills",
  },
  {
    title: "Interests",
    url: "/dashboard/settings/interests",
  },
  {
    title: "Samples",
    url: "/dashboard/settings/samples",
  },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <div
      className={cn(
        "bg-linear-to-t border-b-subtitle/20 shadow-2xs sticky top-0 mb-4 box-border flex h-auto w-full flex-col justify-start gap-2 border-b from-black/50 to-black/10 px-20 pt-2  backdrop-blur-xl",
        isScrolled && "top-0"
      )}
    >
      <h1 className={`${geistMono.className} text-2xl font-semibold`}>
        Settings
      </h1>
      <div className="relative flex flex-row gap-4">
        {links.map((link) => (
          <Link
            className={cn(
              "text-placeholder group transition-all duration-300",
              pathname.includes(link.url) && "text-white"
            )}
            href={link.url}
            key={link.title}
            prefetch
          >
            {link.title}
            <span
              className={cn(
                "mt-2 block h-0.5 w-full bg-transparent transition-all duration-300",
                pathname.includes(link.url) && "bg-white"
              )}
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
