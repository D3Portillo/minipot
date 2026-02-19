"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const ROUTES = [
  { href: "/", label: "Game" },
  { href: "/tickets", label: "My Tickets" },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="flex border-t border-black/10 bg-white">
      {ROUTES.map(({ href, label }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-4 text-sm transition-colors",
              active ? "font-semibold text-black" : "text-black/40"
            )}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
