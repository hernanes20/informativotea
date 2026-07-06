import { Users, Wallet, GraduationCap } from "lucide-react"

const items = [
  {
    icon: Users,
    title: "Pais ou responsáveis",
    description:
      "O benefício é direcionado a pais ou responsáveis de crianças com Transtorno do Espectro Autista (TEA).",
  },
  {
    icon: Wallet,
    title: "Comprovação de baixa renda",
    description:
      "É exigida a comprovação de baixa renda, um dos principais critérios para ter acesso à cota de bolsas.",
  },
  {
    icon: GraduationCap,
    title: "Acesso ao ensino superior",
    description:
      "A lei amplia o acesso ao ensino superior para melhorar a qualificação profissional e a renda da família.",
  },
]

export function Criterios() {
  return (
    <section id="criterios" className="bg-secondary/60">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Na prática</p>
        <h2 className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
          O que a lei prevê para as famílias
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          A concessão da bolsa segue critérios definidos. Conheça os três pilares centrais da proposta.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-xl font-bold text-card-foreground">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
