"use client"

import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 py-4 md:px-10 md:py-[18px] flex items-center justify-between bg-gradient-to-b from-[rgba(13,11,8,0.95)] to-transparent backdrop-blur-sm">
      <Link href="#" className="flex items-center gap-2.5 no-underline">
        <div className="w-9 h-9 bg-[radial-gradient(circle_at_50%_80%,var(--amber),var(--gold)_50%,transparent_70%)] rounded-[50%_50%_40%_40%] relative animate-flicker flex-shrink-0">
          <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-2 bg-[rgba(240,160,48,0.4)] rounded-full blur-[4px]" />
        </div>
        <span className="font-serif text-[1.6rem] font-bold text-[var(--gold-light)] tracking-[0.04em]">
          FÊNIX
        </span>
      </Link>
      <Link 
        href="#donation-form" 
        className="bg-[var(--gold)] text-[var(--bg)] font-sans font-semibold text-[0.85rem] tracking-[0.08em] uppercase px-5 py-2.5 rounded-sm no-underline transition-all duration-200 hover:bg-[var(--gold-light)] hover:-translate-y-px"
      >
        Apadrinhe Agora
      </Link>
    </header>
  )
}
