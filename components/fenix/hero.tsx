"use client"

import Link from "next/link"

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center relative overflow-hidden pt-[120px] pb-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_50%,rgba(201,150,59,0.12),transparent),radial-gradient(ellipse_40%_60%_at_30%_60%,rgba(176,58,46,0.08),transparent),var(--bg)]" />
      
      <div className="max-w-[1100px] mx-auto px-6 relative z-[2]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[60px] items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="text-[0.8rem] tracking-[0.2em] uppercase text-[var(--gold)] mb-5 flex items-center gap-3 justify-center lg:justify-start">
              <span className="block w-8 h-px bg-[var(--gold)]" />
              Curitiba, Paraná · Projeto Social
            </div>
            
            <h1 className="font-serif text-[clamp(3rem,5.5vw,5.2rem)] text-[var(--warm-white)] mb-6 leading-[1.1] font-semibold">
              Uma criança espera<br />
              por <em className="text-[var(--gold-light)] italic">você</em> hoje.
            </h1>
            
            <p className="text-[1.1rem] text-[var(--muted)] leading-[1.7] mb-9 max-w-[480px] mx-auto lg:mx-0">
              58 crianças em abrigos de Curitiba aguardam um padrinho. Seu apoio mensal transforma vidas com material educativo, espiritual e afeto.
            </p>
            
            <div className="flex gap-4 flex-wrap justify-center lg:justify-start">
              <Link 
                href="#donation-form" 
                className="bg-gradient-to-br from-[var(--gold)] to-[var(--amber)] text-[var(--bg)] font-semibold text-[0.95rem] tracking-[0.04em] px-9 py-4 rounded-sm no-underline transition-all duration-300 inline-flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(201,150,59,0.3)]"
              >
                ✦ Apadrinhar uma Criança
              </Link>
              <Link 
                href="#story" 
                className="text-[var(--text)] text-[0.9rem] px-5 py-4 rounded-sm no-underline border border-[rgba(201,150,59,0.25)] transition-all duration-200 inline-flex items-center gap-2 hover:border-[var(--gold)] hover:text-[var(--gold-light)]"
              >
                Conheça a história →
              </Link>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 mt-10 pt-8 border-t border-[rgba(201,150,59,0.15)] justify-center lg:justify-start">
              <div>
                <div className="font-serif text-[2.4rem] font-bold text-[var(--gold-light)] leading-none">58</div>
                <div className="text-[0.75rem] text-[var(--muted)] uppercase tracking-[0.1em] mt-1">Crianças no projeto</div>
              </div>
              <div>
                <div className="font-serif text-[2.4rem] font-bold text-[var(--gold-light)] leading-none">8</div>
                <div className="text-[0.75rem] text-[var(--muted)] uppercase tracking-[0.1em] mt-1">Casas atendidas</div>
              </div>
              <div>
                <div className="font-serif text-[2.4rem] font-bold text-[var(--gold-light)] leading-none">52</div>
                <div className="text-[0.75rem] text-[var(--muted)] uppercase tracking-[0.1em] mt-1">Aguardando padrinho</div>
              </div>
            </div>
          </div>
          
          {/* Visual */}
          <div className="hidden lg:flex justify-center relative">
            <div className="relative w-[380px] h-[460px]">
              {/* Cards behind */}
              <div className="absolute w-[260px] h-[340px] top-5 left-2.5 bg-gradient-to-br from-[#1a1410] to-[#201810] border border-[rgba(201,150,59,0.1)] rounded z-[1] -rotate-[5deg]" />
              <div className="absolute w-[260px] h-[340px] top-5 right-2.5 bg-gradient-to-br from-[#1a1410] to-[#201810] border border-[rgba(201,150,59,0.1)] rounded z-[1] rotate-[5deg]" />
              
              {/* Main card */}
              <div className="absolute w-[300px] h-[380px] top-10 left-1/2 -translate-x-1/2 bg-gradient-to-br from-[var(--bg3)] to-[#241c12] border border-[rgba(201,150,59,0.2)] rounded flex flex-col items-center justify-center gap-4 p-8 z-[3]">
                <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-[#3d2c1a] to-[#5c4020] border-[3px] border-[var(--gold)] flex items-center justify-center font-serif text-[2.4rem] text-[var(--gold-light)] relative">
                  M
                  <span className="absolute -top-2 -right-1 text-[0.9rem] text-[var(--gold)]">✦</span>
                </div>
                <div className="text-center">
                  <div className="font-serif text-[1.6rem] font-semibold text-[var(--warm-white)]">Maria, 7 anos</div>
                  <div className="text-[0.8rem] text-[var(--muted)] tracking-[0.08em] uppercase">Abrigo Lar da Esperança</div>
                </div>
                <div className="bg-[rgba(201,150,59,0.12)] border border-[rgba(201,150,59,0.3)] text-[var(--gold-light)] text-[0.75rem] px-3.5 py-1.5 rounded-full tracking-[0.05em]">
                  ✦ Aguardando padrinho
                </div>
                <p className="text-[0.85rem] text-[var(--muted)] text-center leading-[1.5]">
                  <strong className="text-[var(--gold-pale)]">52 crianças</strong> como Maria<br />
                  ainda esperam por um padrinho
                </p>
              </div>
              
              {/* Floating badges */}
              <div className="absolute top-0 -right-5 bg-[var(--bg3)] border border-[rgba(201,150,59,0.3)] rounded-lg px-4 py-2.5 flex items-center gap-2.5 text-[0.8rem] z-10 whitespace-nowrap backdrop-blur-lg">
                <div className="w-2 h-2 rounded-full bg-[#4caf50] shadow-[0_0_0_3px_rgba(76,175,80,0.2)] animate-pulse-dot flex-shrink-0" />
                <span>6 apadrinhadas este mês</span>
              </div>
              <div className="absolute bottom-2.5 -left-2.5 bg-[var(--bg3)] border border-[rgba(201,150,59,0.3)] rounded-lg px-4 py-2.5 flex items-center gap-2.5 text-[0.8rem] z-10 whitespace-nowrap backdrop-blur-lg">
                <span>🙏</span>
                <span>52 aguardando amor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
