export function StatsBanner() {
  return (
    <section className="bg-gradient-to-br from-emerald-brand to-emerald-dark py-12 text-white sm:py-14">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">Centenas de ofertas analisadas</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          A nossa equipa verifica rigorosamente o catálogo todos os dias para garantir opções 100% ativas,
          verificadas e com o maior nível de segurança para o utilizador português.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          <div className="flex flex-col items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 font-display text-lg font-bold">
              PT
            </span>
            <span className="mt-2 text-xs font-medium text-white/70">Portugal</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 font-display text-lg font-bold">
              24/7
            </span>
            <span className="mt-2 text-xs font-medium text-white/70">Verificação</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/25 font-display text-sm font-bold text-gold">
              ★
            </span>
            <span className="mt-2 text-xs font-medium text-white/70">Qualidade Premium</span>
          </div>
        </div>
      </div>
    </section>
  );
}
