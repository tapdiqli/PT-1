"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { storeGclid } from "@/lib/affiliate";

/** Captures gclid from landing URLs and keeps it for the session. */
export function GclidCapture() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const gclid = searchParams.get("gclid");
    if (gclid) storeGclid(gclid);
  }, [searchParams]);

  return null;
}
