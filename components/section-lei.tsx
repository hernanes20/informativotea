import { Info } from "lucide-react"

export function SectionLei() {
  return (
    <section id="a-lei" className="bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">O que foi aprovado</p>
        <h2 className="mt-3 max-w-3xl text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
          A notícia é verdadeira: a lei existe e já foi sancionada
        </h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="leading-relaxed text-muted-foreground">
              Em 2026, a Câmara Municipal de Manaus aprovou um projeto que foi sancionado e se tornou lei, criando
              uma cota de bolsas universitárias para pais de crianças com Transtorno do Espectro Autista (TEA) em
              situação de baixa renda.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              A proposta é voltada a responsáveis que muitas vezes deixam de estudar ou trabalhar para cuidar dos
              filhos, ampliando o acesso ao ensino superior para melhorar a qualificação profissional e, com isso, a
              renda da família.
            </p>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-border bg-accent/50 p-6">
            <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <p className="leading-relaxed text-foreground">
              Vale um esclarecimento: <strong className="font-semibold">não é uma bolsa para qualquer pai</strong> de
              criança com TEA, nem uma vaga automática em universidade. Há critérios previstos, principalmente
              relacionados à renda e às regras do programa de bolsas do município.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
