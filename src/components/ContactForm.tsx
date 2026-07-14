"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/20";

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-brand/30 bg-emerald-brand/10 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-brand text-white">✓</div>
        <h3 className="mt-4 font-display text-lg font-bold text-white">Mensagem enviada</h3>
        <p className="mt-2 text-sm text-white/60">
          Obrigado pelo seu contacto. A nossa equipa responderá o mais brevemente possível.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-white/70">Nome</span>
          <input required type="text" name="name" autoComplete="name" className={inputClass} />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-white/70">E-mail</span>
          <input required type="email" name="email" autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-white/70">Assunto</span>
        <input required type="text" name="subject" className={inputClass} />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-white/70">Mensagem</span>
        <textarea required name="message" rows={5} className={`${inputClass} resize-none`} />
      </label>
      <label className="flex items-start gap-2 text-xs text-white/50">
        <input required type="checkbox" name="consent" className="mt-0.5" />
        <span>Confirmo que tenho pelo menos 18 anos e aceito a política de privacidade do site.</span>
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-emerald-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark sm:w-auto"
      >
        Enviar mensagem
      </button>
    </form>
  );
}
