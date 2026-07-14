import Link from "next/link";
import type { Casino } from "@/lib/types";
import { getRankedDisplay, getRankBadgeLabel, getRankLabel } from "@/lib/ratings";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StarRating } from "@/components/ui/StarRating";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";

export function CasinoPodium({ casinos }: { casinos: Casino[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {casinos.slice(0, 3).map((casino, i) => {
        const rank = i + 1;
        const { desktopScore, mobileScore, stars } = getRankedDisplay(rank);
        const topBadge = getRankBadgeLabel(rank);
        const isTop = rank === 1;

        return (
          <div
            key={casino.id}
            className={`rounded-2xl border bg-surface-elevated p-5 text-center ${
              isTop ? "border-gold/50 ring-2 ring-gold/30" : "border-white/10"
            }`}
          >
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                isTop ? "bg-gold/15 text-gold" : "bg-emerald-brand/15 text-emerald-glow"
              }`}
            >
              {topBadge ?? `${getRankLabel(rank)} lugar`}
            </span>
            <div className="mt-4 flex justify-center">
              <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="lg" label={casino.name} />
            </div>
            <Link href={`/casinos/${casino.slug}`} className="mt-3 block font-display text-lg font-bold text-white hover:text-emerald-glow">
              {casino.name}
            </Link>
            <div className="mt-1 flex flex-col items-center gap-1">
              <StarRating rating={stars} />
              <ScoreDisplay
                desktopScore={desktopScore}
                mobileScore={mobileScore}
                valueClassName="text-sm font-bold text-white"
                suffixClassName="text-xs text-white/40"
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-emerald-glow">{casino.bonus.headline}</p>
            <div className="mt-4">
              <AffiliateButton href={casino.ctaUrl} variant={isTop ? "gold" : "primary"} size="md" className="w-full">
                Obter Bónus
              </AffiliateButton>
            </div>
            <p className="mt-2 text-[10px] text-white/40">18+ | Aplicam-se T&C</p>
          </div>
        );
      })}
    </div>
  );
}
