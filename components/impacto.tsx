import { CheckCircle2, ShieldCheck } from "lucide-react"

const pontos = [
  "A lei beneficia pais ou responsáveis de crianças com TEA, e não a criança diretamente.",
  "É obrigatória a comprovação de baixa renda para ter acesso à cota de bolsas.",
  "Não há vaga automática: a concessão segue as regras do programa de bolsas do município.",
]

export function Impacto() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Qual é o alcance</p>
        <h2 className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold text-foreground md:text-4xl">
          Pontos essenciais para entender a medida
        </h2>

        <ul className="mt-8 flex flex-col gap-4">
          {pontos.map((ponto) => (
            <li
              key={ponto}
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="leading-relaxed text-card-foreground">{ponto}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-border bg-accent/50 p-6">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-lg font-bold text-foreground">Antes de solicitar</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Cada edital pode ter exigências próprias de renda, documentação e comprovação do diagnóstico de TEA.
              Consulte sempre os canais oficiais da Prefeitura de Manaus e da Câmara Municipal para confirmar prazos e
              requisitos atualizados.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
