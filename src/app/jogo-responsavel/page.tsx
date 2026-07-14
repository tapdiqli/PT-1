import type { Metadata } from "next";
import { site } from "@/lib/casinos";

export const metadata: Metadata = {
  title: "Jogo Responsável",
  description:
    "Informação e recursos de jogo responsável: limites, autoexclusão e linhas de apoio em Portugal.",
  alternates: { canonical: "/jogo-responsavel" },
};

const tips = [
  "Defina um orçamento e um limite de tempo antes de jogar.",
  "Nunca jogue para recuperar perdas.",
  "Encare o jogo como entretenimento, nunca como fonte de rendimento.",
];

export default function ResponsibleGamingPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Jogo Responsável</h1>
      <div className="mt-6 rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm leading-relaxed text-white/80">
        <strong className="text-gold">Aviso:</strong> O jogo a dinheiro pode causar dependência. É proibido a menores de{" "}
        {site.minAge} anos.
      </div>
      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-white/65 [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        <p>
          O jogo deve ser sempre uma forma de diversão. Se sente que perdeu o controlo, procure ajuda imediatamente.
        </p>
        <ul>
          {tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="mt-8 space-y-3">
        <a
          href="https://www.sicad.pt"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-surface-elevated p-5 transition-colors hover:border-emerald-brand/30"
        >
          <div>
            <p className="font-display font-bold text-white">SICAD — Linha Vida</p>
            <p className="text-sm text-white/55">1414 (chamada gratuita)</p>
          </div>
          <span className="text-emerald-glow">→</span>
        </a>
        <a
          href="https://www.jogoresponsavel.pt"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-surface-elevated p-5 transition-colors hover:border-emerald-brand/30"
        >
          <div>
            <p className="font-display font-bold text-white">Jogo Responsável</p>
            <p className="text-sm text-white/55">jogoresponsavel.pt</p>
          </div>
          <span className="text-emerald-glow">→</span>
        </a>
      </div>
    </section>
  );
}
