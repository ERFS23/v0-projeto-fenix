"use client"

import { useEffect, useRef, useState } from "react"

const team = [
  {
    name: "Elias Serrano",
    role: "Estudante universitário",
    bio: "Dedica suas férias e tempo livre ao Projeto Fênix, levando esperança e amor às crianças nas casas lares de Curitiba.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagem%20do%20WhatsApp%20de%202025-02-23%20%C3%A0%28s%29%2015.10.23_97a0b543-1aHXBEL3pTKSsHnyOzmiIdKwz60P69.jpg"
  },
  {
    name: "Alissa Nuñez",
    role: "Estudante universitária",
    bio: "Lidera projetos missionários com crianças desde 2024, entende a missão como seu chamado e propósito de vida. Entende a oportunidade de servir como um privilégio.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alissa%20Serrano%F0%9F%92%95.JPG-gkqFc6ry65D9RoPZJEFW4s7sAvJyOb.jpeg"
  }
]

function TeamCard({ member, index }: { member: typeof team[0], index: number }) {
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
      className={`bg-[var(--bg3)] border border-[rgba(201,150,59,0.15)] rounded overflow-hidden transition-all duration-300 hover:border-[rgba(201,150,59,0.4)] hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-full aspect-[3/4] bg-gradient-to-br from-[var(--bg3)] to-[#2a1f12] overflow-hidden">
        <img 
          src={member.image} 
          alt={`Foto de ${member.name}`}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="p-6 border-t-2 border-[var(--gold)]">
        <div className="font-serif text-[1.5rem] font-semibold text-[var(--warm-white)] mb-1">{member.name}</div>
        <div className="text-[0.75rem] text-[var(--gold)] uppercase tracking-[0.15em] mb-3">✦ {member.role}</div>
        <p className="text-[0.875rem] text-[var(--muted)] leading-relaxed">{member.bio}</p>
      </div>
    </div>
  )
}

export function Team() {
  return (
    <section id="team" className="py-24 bg-[var(--bg)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-[0.75rem] tracking-[0.2em] uppercase text-[var(--gold)] mb-4 flex items-center gap-3 justify-center">
          <span className="text-[0.6rem]">✦</span>
          Quem está por trás
        </div>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-[var(--warm-white)] mb-5 font-semibold leading-[1.1] text-center">
          Conheça nossa<br /><em className="italic">equipe de voluntários</em>
        </h2>
        <p className="text-[1.05rem] text-[var(--muted)] leading-[1.7] max-w-[540px] mx-auto text-center">
          Dedicados a alcançar e transformar vidas, levando o amor de Jesus para crianças!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-14 max-w-[800px] mx-auto">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
