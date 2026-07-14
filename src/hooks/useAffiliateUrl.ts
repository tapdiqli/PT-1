"use client";

import { useEffect, useState } from "react";
import { appendGclid, getStoredGclid } from "@/lib/affiliate";

/** Partner URL with persisted gclid appended when available. */
export function useAffiliateUrl(partnerUrl: string): string {
  const [linkUrl, setLinkUrl] = useState(partnerUrl);

  useEffect(() => {
    const sync = () => setLinkUrl(appendGclid(partnerUrl, getStoredGclid()));
    sync();
    window.addEventListener("gclid-updated", sync);
    return () => window.removeEventListener("gclid-updated", sync);
  }, [partnerUrl]);

  return linkUrl;
}
