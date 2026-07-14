export type AffiliateVariant = "primary" | "gold";
export type AffiliateSize = "sm" | "md" | "lg";

export const affiliateLinkBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-brand";

export const affiliateVariants: Record<AffiliateVariant, string> = {
  primary:
    "bg-emerald-brand text-white hover:bg-emerald-dark shadow-[0_10px_30px_-12px_rgba(15,143,116,0.8)] hover:-translate-y-0.5",
  gold: "bg-gold text-ink hover:brightness-105 shadow-gold hover:-translate-y-0.5",
};

export const affiliateSizes: Record<AffiliateSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function affiliateButtonClass(
  variant: AffiliateVariant = "primary",
  size: AffiliateSize = "md",
  className = "",
): string {
  return `${affiliateLinkBase} ${affiliateVariants[variant]} ${affiliateSizes[size]} ${className}`.trim();
}
