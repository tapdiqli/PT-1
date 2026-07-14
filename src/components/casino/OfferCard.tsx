"use client";

import type { Casino } from "@/lib/types";
import { getRankedDisplay, getRankBadgeLabel, getRankLabel } from "@/lib/ratings";
import { useAffiliateUrl } from "@/hooks/useAffiliateUrl";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StarRating } from "@/components/ui/StarRating";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { CheckIcon } from "@/components/ui/Icons";
import { affiliateButtonClass } from "@/components/ui/affiliateStyles";

interface OfferCardProps {
  casino: Casino;
  /** 1-based position in the desktop display list */
  rank: number;
  /** 1-based position in the mobile display list (defaults to rank) */
  mobileRank?: number;
}

export function OfferCard({ casino, rank, mobileRank = rank }: OfferCardProps) {
  const linkUrl = useAffiliateUrl(casino.ctaUrl);
  const { desktopScore, mobileScore, stars } = getRankedDisplay(rank, mobileRank);
  const topBadge = getRankBadgeLabel(rank);
  const isTop = rank === 1;

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={`group relative block overflow-hidden rounded-2xl border bg-surface-elevated shadow-[0_8px_40px_-16px_rgba(0,0,0,0.6)] transition-all hover:border-emerald-brand/30 hover:shadow-[0_16px_50px_-16px_rgba(15,143,116,0.25)] ${
        isTop ? "border-gold/40 ring-1 ring-gold/20" : "border-white/10"
      }`}
    >
      {topBadge && (
        <div className="absolute right-0 top-0 rounded-bl-xl bg-gradient-to-r from-gold to-[#b8962e] px-4 py-1 text-xs font-bold text-ink">
          {topBadge}
        </div>
      )}

      {/* Mobile layout */}
      <article className="flex flex-col gap-4 p-5 sm:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${
                isTop ? "bg-gold/15 text-gold" : "bg-emerald-brand/15 text-emerald-glow"
              }`}
              aria-label={`Posição ${rank}`}
            >
              {getRankLabel(rank)}
            </div>
            <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="md" label={casino.name} />
          </div>
          <div className="flex flex-col items-center text-center py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Score</p>
            <ScoreDisplay desktopScore={desktopScore} mobileScore={mobileScore} />
            <div className="mt-1">
              <StarRating rating={stars} size={14} showValue={false} />
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="font-display text-lg font-bold leading-snug text-emerald-glow">{casino.bonus.headline}</p>
          <span
            className={affiliateButtonClass(isTop ? "gold" : "primary", "md", "pointer-events-none mt-3 w-full")}
            aria-hidden
          >
            Reclamar o bónus
          </span>
        </div>
      </article>

      {/* Desktop layout */}
      <article className="hidden gap-6 p-6 sm:flex sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
              isTop ? "bg-gold/15 text-gold" : "bg-emerald-brand/15 text-emerald-glow"
            }`}
            aria-label={`Posição ${rank}`}
          >
            {getRankLabel(rank)}
          </div>
          <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="md" label={casino.name} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-glow">
                <CheckIcon className="h-3 w-3" />
                Oferta verificada
              </span>
            </div>
            <p className="mt-2 font-display text-xl font-bold leading-snug text-emerald-glow">
              {casino.bonus.headline}
            </p>
          </div>
        </div>

        <div className="flex w-44 shrink-0 flex-col items-center gap-3">
          <div className="flex flex-col items-center text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">Score</p>
            <ScoreDisplay desktopScore={desktopScore} mobileScore={mobileScore} />
            <div className="mt-1">
              <StarRating rating={stars} size={14} showValue={false} />
            </div>
          </div>
          <span
            className={affiliateButtonClass(isTop ? "gold" : "primary", "md", "pointer-events-none w-full")}
            aria-hidden
          >
            Reclamar o bónus
          </span>
        </div>
      </article>
    </a>
  );
}
