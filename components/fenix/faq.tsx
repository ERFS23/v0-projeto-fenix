"use client"

import { useState } from "react"

const faqs = [
  {
    question: "Como funciona o apadrinhamento?",
    answer: "Você escolhe quantas crianças quer apadrinhar, preenche o formulário e é redirecionado para o WhatsApp da nossa equipe. Lá combinamos o método de pagamento (Cartão ou PIX) e você começa a transformar vidas imediatamente."
  },
  {
    question: "Aceitam boleto bancário?",
    answer: "Não trabalhamos com boleto bancário. Aceitamos apenas Cartão de Crédito e PIX, o que garante maior segurança e agilidade no processo."
  },
  {
    question: "Como posso acompanhar as doações?",
    answer: "Você pode acompanhar as doações, assim como outras ações que realizamos, aqui pelo site ou pelo nosso Instagram @projeto_fenixhope."
  },
  {
    question: "Quando serão entregues os materiais?",
    answer: "Entendemos que é importante que todas as crianças recebam sua Bíblia ilustrada, e não queremos deixar nenhuma de fora. Assim, a entrega será realizada quando todas as crianças receberem um apadrinhamento!"
  },
  {
    question: "Posso conhecer a criança que apadrinho?",
    answer: "Por razões de proteção e privacidade das crianças, não promovemos encontros presenciais. No entanto, você receberá informações sobre o impacto geral do projeto nas crianças atendidas."
  }
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section id="faq" className="py-24 bg-[var(--bg2)]">
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="text-[0.75rem] tracking-[0.2em] uppercase text-[var(--gold)] mb-4 flex items-center gap-3 justify-center">
          <span className="text-[0.6rem]">✦</span>
          Dúvidas frequentes
        </div>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-[var(--warm-white)] mb-5 font-semibold leading-[1.1] text-center">
          Perguntas que<br /><em className="italic">você pode ter</em>
        </h2>

        <div className="mt-12 max-w-[720px] ml-auto">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b border-[rgba(201,150,59,0.1)] overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full py-5 flex justify-between items-center cursor-pointer text-[1.05rem] text-[var(--warm-white)] gap-4 text-left bg-transparent border-none"
              >
                <span>{faq.question}</span>
                <span 
                  className={`text-[var(--gold)] text-[1.2rem] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-45' : ''
                  }`}
                >
                  +
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-400 text-[0.95rem] text-[var(--muted)] leading-[1.7] ${
                  openIndex === index ? 'max-h-[200px] pb-5' : 'max-h-0'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
