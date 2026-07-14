import { getTopCasinos } from "@/lib/casinos";
import { ButtonLink } from "@/components/ui/Button";
import { CasinoMiniRow } from "@/components/casino/CasinoMiniRow";
import { CheckIcon, StarBadgeIcon } from "@/components/ui/Icons";

const trust = ["Licenciados SRIJ", "100% independentes", "Bónus verificados"];

export function Hero() {
  const top = getTopCasinos(4);

  return (
    <section className="relative overflow-hidden">
      <div className="emerald-radial absolute inset-0" aria-hidden />
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 pb-10 pt-6 sm:px-6 md:grid-cols-[1.02fr_0.98fr] md:gap-10 lg:gap-14 lg:pb-16 lg:pt-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-brand/20 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-dark shadow-sm">
            <StarBadgeIcon className="h-3.5 w-3.5 text-gold" />
            Ranking atualizado — Julho de 2026
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Os melhores <span className="gold-text">cassinos online</span> de Portugal
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/70 sm:text-base">
            Comparamos os cassinos licenciados pelo SRIJ para lhe mostrar os bónus mais vantajosos, os pagamentos mais
            rápidos e as experiências mais seguras. Sem rodeios.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonLink href="/analises" size="lg" variant="primary">
              Ver ranking completo
            </ButtonLink>
            <ButtonLink href="/bonus" size="lg" variant="outline">
              Melhores bónus
            </ButtonLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-medium text-ink/70">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-brand/10">
                  <CheckIcon className="h-3 w-3 text-emerald-brand" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-black/5 bg-white/80 p-4 shadow-[0_30px_80px_-40px_rgba(15,143,116,0.45)] backdrop-blur-sm">
            <div className="flex items-center justify-between px-1 pb-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-emerald-dark">
                Top cassinos hoje
              </h2>
              <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-bold text-[#8a6d1a]">
                Verificado
              </span>
            </div>
            <div className="space-y-2.5">
              {top.map((casino, i) => (
                <CasinoMiniRow key={casino.id} casino={casino} rank={i + 1} />
              ))}
            </div>
            <p className="px-1 pt-3 text-center text-[10px] leading-tight text-ink/40">
              Publicidade | 18+ | Aplicam-se termos e condições | Jogue com responsabilidade
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
