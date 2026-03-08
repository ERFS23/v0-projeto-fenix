"use client"

import { useEffect, useRef, useState } from "react"

const offerings = [
  {
    icon: "📚",
    name: "Nosso Amiguinho",
    desc: "Revista educativa e espiritual voltada para crianças, com histórias, lições e atividades interativas mensais."
  },
  {
    icon: "✝️",
    name: "Bíblia Ilustrada",
    desc: "Bíblia especialmente desenvolvida para crianças, com ilustrações coloridas e linguagem acessível."
  },
  {
    icon: "❤️",
    name: "Vida e Saúde",
    desc: "Material de saúde e bem-estar infantil com orientações práticas sobre nutrição, higiene e cuidados."
  },
  {
    icon: "🌱",
    name: "Alimento Espiritual",
    desc: "Devocionais e histórias bíblicas adaptadas para despertar valores e fé no coração das crianças."
  },
  {
    icon: "👼",
    name: "Oferta do Anjo",
    desc: "Contribuição especial que financia itens de emergência e necessidades específicas de cada criança."
  },
  {
    icon: "🎉",
    name: "Eventos Especiais",
    desc: "Participação em celebrações, atividades recreativas e momentos especiais que criam memórias preciosas."
  }
]

function OfferingCard({ offering, index }: { offering: typeof offerings[0], index: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div 
      ref={cardRef}
      className={`bg-[var(--bg3)] border border-[rgba(201,150,59,0.12)] rounded p-7 transition-all duration-300 relative overflow-hidden group hover:border-[rgba(201,150,59,0.3)] hover:-translate-y-0.5 hover:shadow-[0_16px_48px_rgba(0,0,0,0.3)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[var(--gold)] to-[var(--amber)] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
      <span className="text-[1.8rem] block mb-4">{offering.icon}</span>
      <div className="font-serif text-[1.3rem] font-semibold text-[var(--warm-white)] mb-2">{offering.name}</div>
      <p className="text-[0.875rem] text-[var(--muted)] leading-relaxed">{offering.desc}</p>
    </div>
  )
}

export function Offerings() {
  return (
    <section id="offerings" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-[0.75rem] tracking-[0.2em] uppercase text-[var(--gold)] mb-4 flex items-center gap-3">
          <span className="text-[0.6rem]">✦</span>
          O que seu apoio entrega
        </div>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-[var(--warm-white)] mb-5 font-semibold leading-[1.1]">
          Tudo que uma criança<br /><em className="italic">precisa para florescer</em>
        </h2>
        <p className="text-[1.05rem] text-[var(--muted)] leading-[1.7] max-w-[540px]">
          Cada apadrinhamento inclui materiais cuidadosamente escolhidos para o desenvolvimento integral da criança.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {offerings.map((offering, index) => (
            <OfferingCard key={offering.name} offering={offering} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
