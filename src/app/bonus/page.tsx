import type { Metadata } from "next";
import Link from "next/link";
import { getCasinos, site } from "@/lib/casinos";
import { getRankedDisplay, getRankLabel } from "@/lib/ratings";
import { PageHeader } from "@/components/layout/PageHeader";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const metadata: Metadata = {
  title: "Melhores bónus de casino",
  description:
    "Compare os melhores bónus de boas-vindas, rodadas grátis e ofertas sem depósito dos cassinos online licenciados em Portugal.",
  alternates: { canonical: "/bonus" },
};

export default function BonusPage() {
  const casinos = getCasinos();

  return (
    <>
      <PageHeader
        eyebrow="Ofertas verificadas"
        title="Os melhores bónus de casino em Portugal"
        description="Rodadas grátis, bónus de correspondência e ofertas sem depósito — todas verificadas e com os termos claramente explicados."
        breadcrumbs={[
          { href: "/", label: "Início" },
          { href: "/bonus", label: "Bónus" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {casinos.map((casino, i) => {
            const rank = i + 1;
            const { desktopScore } = getRankedDisplay(rank);
            return (
            <article
              key={casino.id}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface-elevated shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-brand/30"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-emerald-brand to-emerald-dark p-6 text-white">
                <div className="bg-grid absolute inset-0 opacity-20" aria-hidden />
                <div className="relative flex items-center justify-between">
                  <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="md" label={casino.name} />
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">
                    {getRankLabel(rank)} · {desktopScore.toFixed(1)}/10
                  </span>
                </div>
                <p className="relative mt-5 text-xs font-semibold uppercase tracking-wider text-white/70">
                  Bónus de boas-vindas
                </p>
                <p className="relative mt-1 font-display text-2xl font-bold leading-tight">{casino.bonus.headline}</p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-ink/[0.03] p-3">
                    <dt className="text-xs text-ink/50">Depósito mín.</dt>
                    <dd className="font-bold text-ink">{casino.bonus.minDeposit}</dd>
                  </div>
                  <div className="rounded-xl bg-ink/[0.03] p-3">
                    <dt className="text-xs text-ink/50">Aposta</dt>
                    <dd className="font-bold text-ink">{casino.bonus.wagering}</dd>
                  </div>
                  <div className="rounded-xl bg-ink/[0.03] p-3">
                    <dt className="text-xs text-ink/50">Rodadas grátis</dt>
                    <dd className="font-bold text-ink">{casino.bonus.freeSpins}</dd>
                  </div>
                  <div className="rounded-xl bg-ink/[0.03] p-3">
                    <dt className="text-xs text-ink/50">Código</dt>
                    <dd className="font-bold text-ink">{casino.bonus.code ?? "—"}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-2">
                  <AffiliateButton href={casino.ctaUrl} variant="gold" size="md" className="w-full">
                    Resgatar Bónus
                  </AffiliateButton>
                  <Link
                    href={`/casinos/${casino.slug}`}
                    className="text-center text-xs font-medium text-emerald-dark underline underline-offset-2"
                  >
                    Ver termos e análise
                  </Link>
                </div>
                <p className="mt-3 text-[10px] leading-tight text-ink/40">
                  18+ | Aplicam-se termos e condições | Jogue com responsabilidade
                </p>
              </div>
            </article>
            );
          })}
        </div>

        <div className="mt-12 rounded-3xl border border-black/5 bg-ink/[0.02] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-ink">Como avaliamos um bónus</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/65">
            Um bónus generoso não é necessariamente um bom bónus. Analisamos o requisito de aposta (wagering), o prazo
            para o cumprir, o depósito mínimo e as contribuições de cada jogo. O objetivo é ajudá-lo a compreender o
            valor real de cada oferta antes de se registar. Leia sempre os termos completos no site do operador.
          </p>
          <p className="mt-4 text-xs text-ink/45">
            Todas as ofertas se destinam a maiores de {site.minAge} anos e estão sujeitas a alterações por parte dos
            operadores.
          </p>
        </div>
      </section>
    </>
  );
}
