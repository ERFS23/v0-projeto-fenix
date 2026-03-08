"use client"

import Link from "next/link"

export function Story() {
  return (
    <section id="story" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_40%,rgba(201,150,59,0.07),transparent)] pointer-events-none" />
      
      <div className="max-w-[1100px] mx-auto px-6 relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div>
            <div className="text-[0.75rem] tracking-[0.2em] uppercase text-[var(--gold)] mb-4 flex items-center gap-3">
              <span className="text-[0.6rem]">✦</span>
              Uma história real
            </div>
            <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-[var(--warm-white)] mb-5 font-semibold leading-[1.1]">
              A transformação<br />de <em className="italic">Maria</em>
            </h2>
            
            <blockquote className="font-serif text-[1.8rem] italic text-[var(--warm-white)] leading-[1.4] my-7 pl-6 border-l-[3px] border-[var(--gold)]">
              "Pela primeira vez na vida, eu sabia que alguém me amava de longe."
            </blockquote>
            
            <p className="text-[var(--muted)] leading-[1.8] mb-5">
              Maria chegou ao abrigo aos 5 anos, calada e fechada. Depois de 8 meses apadrinhada, ela sorri, conta histórias da Bíblia para os outros e diz que quer ser professora.
            </p>
            <p className="text-[var(--muted)] leading-[1.8] mb-8">
              O padrinho dela nunca a conheceu pessoalmente. Mas o impacto de R$21,65 por mês mudou o mundo dela completamente.
            </p>
            
            <Link 
              href="#donation-form"
              className="bg-gradient-to-br from-[var(--gold)] to-[var(--amber)] text-[var(--bg)] font-semibold text-[0.95rem] tracking-[0.04em] px-9 py-4 rounded-sm no-underline transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,150,59,0.3)]"
            >
              Ser padrinho de uma Maria →
            </Link>
          </div>
          
          <div className="relative">
            <div className="w-full aspect-[3/4] bg-gradient-to-br from-[var(--bg3)] to-[#2a1f12] rounded border border-[rgba(201,150,59,0.2)] flex items-center justify-center relative overflow-hidden">
              <div className="flex flex-col items-center gap-4 text-[var(--muted)] text-center p-10">
                <div className="text-[4rem] opacity-40">🌸</div>
                <strong className="text-[var(--gold-light)] font-serif text-[1.3rem]">Foto de Maria</strong>
                <p className="text-[0.8rem] opacity-60">
                  Adicione maria-after.jpg<br />aos assets do projeto
                </p>
              </div>
              
              <div className="absolute -bottom-5 -right-5 w-[140px] h-[140px] bg-gradient-to-br from-[var(--bg3)] to-[#1a1208] border-2 border-[var(--gold)] rounded flex items-center justify-center flex-col gap-1 z-[5]">
                <div className="text-[2.5rem]">✨</div>
                <div className="text-[0.75rem] text-[var(--gold-light)] tracking-[0.08em] uppercase">Depois</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
