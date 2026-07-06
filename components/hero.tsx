import Image from "next/image"
import { ArrowRight, ShieldCheck } from "lucide-react"

export function Hero() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Portal Informativo · Direitos e Inclusão
          </span>

          <h1 className="text-balance font-serif text-4xl font-bold leading-tight md:text-5xl">
            Manaus cria cota de bolsas universitárias para pais de crianças com TEA
          </h1>

          <p className="max-w-md text-pretty leading-relaxed text-primary-foreground/80">
            Sancionada em 2026, a lei reserva bolsas do ensino superior a pais e responsáveis de crianças com
            Transtorno do Espectro Autista em situação de baixa renda. Entenda o que a lei realmente garante.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#a-lei"
              className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
            >
              Entenda a lei
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#criterios"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              Quem pode se beneficiar
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-primary-foreground/15 shadow-2xl">
          <Image
            src="/hero-educacao.png"
            alt="Capelo de formatura sobre livros, representando o acesso ao ensino superior"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </header>
  )
}
