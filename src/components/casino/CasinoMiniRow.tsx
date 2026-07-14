import Link from "next/link";
import type { Casino } from "@/lib/types";
import { calculateStars, getRankLabel } from "@/lib/ratings";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { StarRating } from "@/components/ui/StarRating";

export function CasinoMiniRow({ casino, rank }: { casino: Casino; rank: number }) {
  const stars = calculateStars(rank);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-surface-elevated p-3 transition-colors hover:border-emerald-brand/30">
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-brand/15 text-xs font-bold text-emerald-glow">
        {getRankLabel(rank)}
      </div>
          <BrandLogo initials={casino.initials} gradient={casino.gradient} logo={casino.logo} size="sm" label={casino.name} />
      <div className="min-w-0 flex-1">
        <Link href={`/casinos/${casino.slug}`} className="block truncate text-sm font-bold text-white hover:text-emerald-glow">
          {casino.name}
        </Link>
        <div className="flex items-center gap-2">
          <StarRating rating={stars} size={12} showValue={false} />
          <span className="truncate text-[11px] text-white/50">{casino.bonus.headline}</span>
        </div>
      </div>
      <AffiliateButton href={casino.ctaUrl} variant="primary" size="sm" className="shrink-0">
        Jogar
      </AffiliateButton>
    </div>
  );
}
