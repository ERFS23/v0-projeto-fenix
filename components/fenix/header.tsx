"use client"

import Link from "next/link"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 py-4 md:px-10 md:py-[18px] flex items-center justify-between bg-gradient-to-b from-[rgba(13,11,8,0.95)] to-transparent backdrop-blur-sm">
      <Link href="#" className="flex items-center gap-2.5 no-underline">
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_8221.JPG-KxKEy1vUFCpzTeJmQK2bZxf50BthLQ.jpeg" 
          alt="Logo Projeto Fênix" 
          className="w-10 h-10 object-contain rounded"
        />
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
