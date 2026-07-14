import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSlugs, getCasinoBySlug, getCasinoRank, getCasinos, site } from "@/lib/casinos";
import { getRankedDisplay, getRankBadgeLabel, getRankLabel } from "@/lib/ratings";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StarRating } from "@/components/ui/StarRating";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { CheckIcon, XIcon } from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const casino = getCasinoBySlug(slug);
  if (!casino) return { title: "Cassino não encontrado" };
  return {
    title: `Análise ${casino.name} (2026)`,
    description: `${casino.summary} Bónus: ${casino.bonus.headline}.`,
    alternates: { canonical: `/casinos/${casino.slug}` },
  };
}

const specLabels = {
  established: "Fundado em",
  license: "Licença",
  payoutTime: "Tempo de levantamento",
  gameCount: "Nº de jogos",
} as const;

export default async function CasinoReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const casino = getCasinoBySlug(slug);
  if (!casino) notFound();

  const rank = getCasinoRank(casino.slug);
  const { desktopScore, mobileScore, stars } = getRankedDisplay(rank);
  const topBadge = getRankBadgeLabel(rank);

  const others = getCasinos()
    .filter((c) => c.slug !== casino.slug)
    .slice(0, 3);

  const specs = [
    { label: specLabels.established, value: casino.established },
    { label: specLabels.license, value: casino.license },
    { label: specLabels.payoutTime, value: casino.payoutTime },
    { label: specLabels.gameCount, value: `${casino.gameCount.toLocaleString("pt-PT")}+` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@type": "Organization", name: casino.name },
    reviewRating: { "@type": "Rating", ratingValue: stars, bestRating: 5 },
    author: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-white/10 bg-ink-soft text-white">
        <div className="emerald-radial absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
          <nav aria-label="Trilho" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/50">
            <Link href="/" className="hover:text-gold">Início</Link>
            <span>/</span>
            <span className="text-white/80">{casino.name}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="lg" label={casino.name} />
              <div>
                {topBadge && (
                  <span className="inline-block rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
                    {topBadge}
                  </span>
                )}
                <span
                  className={`inline-block rounded-full bg-emerald-brand/15 px-3 py-1 text-xs font-bold text-emerald-glow ${topBadge ? "ml-2" : ""}`}
                >
                  {getRankLabel(rank)}
                </span>
                <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Análise {casino.name}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <StarRating rating={stars} size={18} />
                  <ScoreDisplay
                    desktopScore={desktopScore}
                    mobileScore={mobileScore}
                    valueClassName="font-display text-lg font-bold text-white"
                    suffixClassName="text-sm font-medium text-white/40"
                  />
                  <span className="text-sm text-white/60">
                    {casino.reviews.toLocaleString("pt-PT")} avaliações de utilizadores
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-sm sm:min-w-72">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Bónus de boas-vindas</p>
              <p className="mt-1 font-display text-xl font-bold text-white">{casino.bonus.headline}</p>
              <AffiliateButton href={casino.ctaUrl} variant="gold" size="lg" className="mt-4 w-full">
                Visitar {casino.name}
              </AffiliateButton>
              <p className="mt-2 text-[10px] text-white/50">18+ | Aplicam-se T&C | Jogue com responsabilidade</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl font-bold text-white">Resumo da análise</h2>
            <p className="mt-3 leading-relaxed text-white/65">{casino.summary}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">Vantagens e desvantagens</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-brand/25 bg-emerald-brand/10 p-5">
                <h3 className="font-semibold text-emerald-glow">Prós</h3>
                <ul className="mt-3 space-y-2">
                  {casino.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-white/75">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
                <h3 className="font-semibold text-white/70">Contras</h3>
                <ul className="mt-3 space-y-2">
                  {casino.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm text-white/75">
                      <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400/80" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">Destaques</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {casino.features.map((f) => (
                <span key={f} className="rounded-full border border-emerald-brand/25 bg-surface-elevated px-3 py-1.5 text-sm text-white/70">
                  {f}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">Detalhes do bónus</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-white/10">
                  <tr className="bg-surface-elevated"><td className="px-4 py-3 font-medium text-white/50">Correspondência</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.matchPercent}%</td></tr>
                  <tr className="bg-surface"><td className="px-4 py-3 font-medium text-white/50">Montante máximo</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.maxAmount}</td></tr>
                  <tr className="bg-surface-elevated"><td className="px-4 py-3 font-medium text-white/50">Rodadas grátis</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.freeSpins}</td></tr>
                  <tr className="bg-surface"><td className="px-4 py-3 font-medium text-white/50">Requisito de aposta</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.wagering}</td></tr>
                  <tr className="bg-surface-elevated"><td className="px-4 py-3 font-medium text-white/50">Depósito mínimo</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.minDeposit}</td></tr>
                  <tr className="bg-surface"><td className="px-4 py-3 font-medium text-white/50">Código promocional</td><td className="px-4 py-3 font-semibold text-white">{casino.bonus.code ?? "Não necessário"}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-white/45">
              Os termos e condições completos aplicam-se e estão disponíveis no site do operador. Os bónus destinam-se a
              maiores de {site.minAge} anos. Jogue com responsabilidade.
            </p>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-surface-elevated p-5 lg:sticky lg:top-20">
            <h3 className="font-display text-lg font-bold text-white">Ficha técnica</h3>
            <dl className="mt-4 space-y-3">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-3 text-sm">
                  <dt className="text-white/50">{s.label}</dt>
                  <dd className="font-semibold text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="text-xs font-medium text-white/50">Métodos de pagamento</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {casino.paymentMethods.map((m) => (
                  <span key={m} className="rounded-md bg-emerald-brand/15 px-2 py-1 text-xs font-medium text-emerald-glow">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <AffiliateButton href={casino.ctaUrl} variant="primary" size="md" className="mt-5 w-full">
              Obter Bónus
            </AffiliateButton>
          </div>

          <div className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
            <h3 className="font-display text-base font-bold text-white">Outras opções</h3>
            <ul className="mt-3 space-y-3">
              {others.map((c) => {
                const otherRank = getCasinoRank(c.slug);
                const otherStars = getRankedDisplay(otherRank).stars;
                return (
                <li key={c.id}>
                  <Link href={`/casinos/${c.slug}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-white/5">
                    <BrandLogo initials={c.initials} gradient={c.gradient} size="sm" label={c.name} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {getRankLabel(otherRank)} {c.name}
                      </p>
                      <StarRating rating={otherStars} size={12} />
                    </div>
                  </Link>
                </li>
              );})}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
