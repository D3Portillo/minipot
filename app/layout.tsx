import type { Metadata } from "next"
import "./globals.css"

import { Geist } from "next/font/google"
import { TopNav } from "@/components/TopNav"
import { BottomNav } from "@/components/BottomNav"

const geist = Geist({
  subsets: [],
  weight: ["400", "600", "800"],
})

export const metadata: Metadata = {
  title: "minipot",
  description: "Fractional lottery tickets",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} flex min-h-dvh flex-col bg-slate-200 antialiased`}
      >
        <TopNav />
        <main className="flex flex-1 flex-col">{children}</main>
        <BottomNav />
      </body>
    </html>
  )
}
