"use client"

import { beautifyAddress } from "@/lib/utils"

const MOCK_ADDRESS = "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b"

export function TopNav() {
  return (
    <header className="flex items-center justify-between px-5 py-4">
      <span className="text-lg font-semibold tracking-tight">minipot</span>
      <div className="flex items-center gap-2.5">
        <span className="text-sm text-black/40">
          {beautifyAddress(MOCK_ADDRESS)}
        </span>
        <div className="size-8 rounded-lg bg-black" />
      </div>
    </header>
  )
}
