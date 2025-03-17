import { geistSans } from "@/styles/fonts"
import type { Metadata } from "next"

import "@styles/globals.css"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  title: "ApplAI",
  description:
    "Helping you land your dream job with AI-powered job applications.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans}`}>
        <Toaster />
        {children}
      </body>
    </html>
  )
}
