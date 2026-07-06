"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    q: "A notícia sobre a lei em Manaus é verdadeira?",
    a: "Sim. Em 2026 a Câmara Municipal de Manaus aprovou um projeto que foi sancionado e virou lei, criando uma cota de bolsas universitárias para pais de crianças com TEA em situação de baixa renda.",
  },
  {
    q: "Qualquer pai de criança com TEA recebe a bolsa?",
    a: "Não. O benefício não é automático. É preciso ser pai ou responsável de criança com TEA, comprovar baixa renda e atender às regras do programa de bolsas do município.",
  },
  {
    q: "A lei garante vaga automática na universidade?",
    a: "Não. A lei cria uma cota dentro de um programa de bolsas, mas a concessão depende de critérios previstos, principalmente relacionados à renda.",
  },
  {
    q: "Qual é o objetivo da lei?",
    a: "Ampliar o acesso ao ensino superior para melhorar a qualificação profissional e, consequentemente, a renda de famílias em que um dos responsáveis reduziu a jornada ou deixou o emprego para cuidar do filho.",
  },
  {
    q: "Onde confirmar os requisitos atualizados?",
    a: "Nos canais oficiais da Prefeitura de Manaus e da Câmara Municipal, que divulgam editais com prazos, documentação e critérios de renda específicos.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="bg-secondary/60">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-primary">
          Perguntas frequentes
        </p>
        <h2 className="mt-3 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
          Dúvidas comuns
        </h2>

        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-card-foreground"
                  >
                    {item.q}
                    <ChevronDown
                      className={`size-5 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <p className="border-t border-border px-5 py-4 leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
