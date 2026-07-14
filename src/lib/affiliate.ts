export const GCLID_STORAGE_KEY = "top-cassinos-gclid";

/** Persist gclid for the current browser session. */
export function storeGclid(gclid: string): void {
  if (typeof window === "undefined" || !gclid) return;
  sessionStorage.setItem(GCLID_STORAGE_KEY, gclid);
  window.dispatchEvent(new CustomEvent("gclid-updated", { detail: gclid }));
}

/** Read stored gclid, falling back to the current page URL. */
export function getStoredGclid(): string | null {
  if (typeof window === "undefined") return null;

  const stored = sessionStorage.getItem(GCLID_STORAGE_KEY);
  if (stored) return stored;

  const fromUrl = new URLSearchParams(window.location.search).get("gclid");
  if (fromUrl) {
    sessionStorage.setItem(GCLID_STORAGE_KEY, fromUrl);
    return fromUrl;
  }

  return null;
}

/** Append gclid as a query parameter on outgoing partner URLs. */
export function appendGclid(partnerUrl: string, gclid: string | null): string {
  if (!gclid) return partnerUrl;

    return `${partnerUrl}${encodeURIComponent(gclid)}`;

}

export function buildAffiliateUrl(partnerUrl: string, gclid: string | null = getStoredGclid()): string {
  return appendGclid(partnerUrl, gclid);
}
