import Link from "next/link";
import type { Casino } from "@/lib/types";
import { getRankedDisplay, getRankBadgeLabel, getRankLabel } from "@/lib/ratings";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StarRating } from "@/components/ui/StarRating";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { CheckIcon } from "@/components/ui/Icons";

interface CasinoRankCardProps {
  casino: Casino;
  rank: number;
  mobileRank?: number;
}

export function CasinoRankCard({ casino, rank, mobileRank = rank }: CasinoRankCardProps) {
  const { desktopScore, mobileScore, stars } = getRankedDisplay(rank, mobileRank);
  const topBadge = getRankBadgeLabel(rank);
  const isTop = rank === 1;

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-surface-elevated p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-brand/30 sm:p-6">
      {topBadge && (
        <div className="absolute right-0 top-0 rounded-bl-2xl bg-gradient-to-r from-gold to-[#c49a2a] px-4 py-1.5 text-xs font-bold text-ink">
          {topBadge}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-bold ${
              isTop ? "bg-gold/15 text-gold" : "bg-emerald-brand/15 text-emerald-glow"
            }`}
          >
            {getRankLabel(rank)}
          </div>
          <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="md" label={casino.name} />
          <div className="md:hidden">
            <h3 className="font-display text-lg font-bold text-white">{casino.name}</h3>
            <StarRating rating={stars} />
          </div>
        </div>

        <div className="min-w-0">
          <div className="hidden md:block">
            <Link href={`/casinos/${casino.slug}`} className="font-display text-xl font-bold text-white hover:text-emerald-glow">
              {casino.name}
            </Link>
            <div className="mt-1 flex items-center gap-3">
              <StarRating rating={stars} />
              <ScoreDisplay
                desktopScore={desktopScore}
                mobileScore={mobileScore}
                valueClassName="text-sm font-bold text-white"
                suffixClassName="text-xs text-white/40"
              />
            </div>
          </div>
          <div className="mt-2 rounded-2xl bg-emerald-brand/10 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-glow">Bónus de boas-vindas</p>
            <p className="font-display text-lg font-bold text-white">{casino.bonus.headline}</p>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {casino.features.slice(0, 3).map((f) => (
              <li key={f} className="flex items-center gap-1.5 text-xs text-white/70">
                <CheckIcon className="h-3.5 w-3.5 text-emerald-brand" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-stretch gap-2 md:w-44">
          <AffiliateButton href={casino.ctaUrl} variant={isTop ? "gold" : "primary"} size="md" className="w-full">
            Obter Bónus
          </AffiliateButton>
          <Link
            href={`/casinos/${casino.slug}`}
            className="text-center text-xs font-medium text-emerald-glow underline underline-offset-2"
          >
            Ler análise completa
          </Link>
          <p className="text-center text-[10px] leading-tight text-white/40">
            18+ | Aplicam-se T&C | Jogue com responsabilidade
          </p>
        </div>
      </div>
    </article>
  );
}
