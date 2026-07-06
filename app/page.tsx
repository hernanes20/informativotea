import { Hero } from "@/components/hero"
import { SectionLei } from "@/components/section-lei"
import { Criterios } from "@/components/criterios"
import { Justificativa } from "@/components/justificativa"
import { Impacto } from "@/components/impacto"
import { Faq } from "@/components/faq"
import { ResumoFooter } from "@/components/resumo-footer"

export default function Page() {
  return (
    <main>
      <Hero />
      <SectionLei />
      <Criterios />
      <Justificativa />
      <Impacto />
      <Faq />
      <ResumoFooter />
    </main>
  )
}
