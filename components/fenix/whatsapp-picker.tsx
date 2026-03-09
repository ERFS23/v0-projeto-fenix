"use client"

import { useState, useRef, useEffect } from "react"

const CONSULTORS = [
  {
    name: "Elias Serrano",
    role: "Estudante universitário",
    phone: "5519981481280",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-02-23%20%C3%A0%28s%29%2015.10.23_97a0b543-1aHXBEL3pTKSsHnyOzmiIdKwz60P69.jpg",
  },
  {
    name: "Alissa Nuñez",
    role: "Estudante universitária",
    phone: "5541991910915",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alissa%20Serrano%F0%9F%92%95.JPG-gkqFc6ry65D9RoPZJEFW4s7sAvJyOb.jpeg",
  },
]

interface WhatsAppPickerProps {
  message: string
  children: (onClick: () => void) => React.ReactNode
}

export function WhatsAppPicker({ message, children }: WhatsAppPickerProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    if (open) document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  const go = (phone: string) => {
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank")
    setOpen(false)
  }

  return (
    <div className="relative w-full" ref={ref}>
      {children(() => setOpen((v) => !v))}

      {open && (
        <div className="absolute bottom-full left-0 right-0 mb-3 bg-[#1c1610] border border-[rgba(201,150,59,0.3)] rounded-md shadow-[0_16px_48px_rgba(0,0,0,0.5)] z-50 overflow-hidden animate-fade-in">
          <p className="text-[0.75rem] text-[var(--muted)] uppercase tracking-[0.15em] px-5 pt-4 pb-2">
            Com quem você quer falar?
          </p>
          {CONSULTORS.map((c) => (
            <button
              key={c.phone}
              onClick={() => go(c.phone)}
              className="w-full flex items-center gap-4 px-5 py-3.5 text-left transition-colors duration-150 hover:bg-[rgba(201,150,59,0.08)] border-b border-[rgba(201,150,59,0.08)] last:border-b-0 group"
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-11 h-11 rounded-full object-cover object-top border-2 border-[rgba(201,150,59,0.2)] group-hover:border-[var(--gold)] transition-colors duration-150 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-[var(--warm-white)] font-semibold text-[0.9rem] leading-tight">{c.name}</div>
                <div className="text-[var(--muted)] text-[0.75rem]">{c.role}</div>
              </div>
              <svg className="w-4 h-4 text-[#25d366] flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
