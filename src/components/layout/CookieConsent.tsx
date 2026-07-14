"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "tc-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const decide = (choice: "accepted" | "rejected") => {
    window.localStorage.setItem(STORAGE_KEY, choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] px-4 pb-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-white/10 bg-surface-elevated/95 p-5 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center">
        <p className="flex-1 text-sm leading-relaxed text-white/70">
          Utilizamos cookies para melhorar a sua experiência e analisar o tráfego. Ao continuar, aceita a nossa{" "}
          <Link href="/politica-de-privacidade" className="font-semibold text-emerald-glow underline underline-offset-2">
            política de privacidade
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="rounded-full bg-emerald-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
