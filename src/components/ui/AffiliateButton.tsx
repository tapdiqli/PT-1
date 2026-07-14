"use client";

import type { ReactNode } from "react";
import { useAffiliateUrl } from "@/hooks/useAffiliateUrl";
import { affiliateButtonClass, type AffiliateSize, type AffiliateVariant } from "@/components/ui/affiliateStyles";

interface AffiliateButtonProps {
  href: string;
  children: ReactNode;
  variant?: AffiliateVariant;
  size?: AffiliateSize;
  className?: string;
}

/**
 * Outbound link to a partner operator. Uses rel="sponsored nofollow" for
 * Google Ads / SEO compliance and always opens the operator in a new tab.
 */
export function AffiliateButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: AffiliateButtonProps) {
  const linkUrl = useAffiliateUrl(href);

  return (
    <a
      href={linkUrl}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={affiliateButtonClass(variant, size, className)}
    >
      {children}
    </a>
  );
}
