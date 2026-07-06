export function ResumoFooter() {
  return (
    <>
      <section className="bg-background">
        <div className="mx-auto max-w-3xl px-6 pb-16 md:pb-20">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Em resumo</p>
            <p className="mt-4 leading-relaxed text-card-foreground">
              Manaus sancionou, em 2026, uma lei que cria cota de bolsas universitárias para pais e responsáveis de
              crianças com Transtorno do Espectro Autista (TEA) em situação de baixa renda. A medida busca melhorar a
              qualificação e a renda dessas famílias. A bolsa, porém, não é automática nem destinada a qualquer pai:
              depende de comprovação de renda e das regras do programa municipal.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-center px-6 py-12">
          <img
            src="/logowill.png"
            alt="Williams Silva"
            className="h-16 w-auto object-contain"
            style={{ maxWidth: '280px' }}
          />
        </div>
      </footer>
    </>
  )
}
