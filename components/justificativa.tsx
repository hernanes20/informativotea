import { Quote } from "lucide-react"

export function Justificativa() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary-foreground/70">
          A justificativa
        </p>
        <Quote className="mx-auto mt-6 size-8 text-primary-foreground/50" aria-hidden="true" />
        <blockquote className="mt-4 text-balance font-serif text-2xl font-bold leading-snug md:text-3xl">
          Muitas famílias enfrentam dificuldades financeiras porque um dos responsáveis reduz a jornada de trabalho
          ou deixa o emprego para acompanhar o tratamento da criança.
        </blockquote>
        <p className="mx-auto mt-6 max-w-2xl text-pretty leading-relaxed text-primary-foreground/80">
          Segundo o autor do projeto, a bolsa seria uma forma de oferecer oportunidades de formação e melhorar a
          condição socioeconômica dessas famílias, quebrando o ciclo em que o cuidado com o filho impede o
          desenvolvimento profissional dos pais.
        </p>
      </div>
    </section>
  )
}
