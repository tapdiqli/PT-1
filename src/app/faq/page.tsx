import type { Metadata } from "next";
import Link from "next/link";
import { getFaqsByCategory, site } from "@/lib/casinos";
import { Faq } from "@/components/ui/Faq";

export const metadata: Metadata = {
  title: "Perguntas Frequentes (FAQ)",
  description: `Respostas às perguntas mais comuns sobre o ${site.name}, bónus de cassino, segurança e jogo responsável em Portugal.`,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const grouped = getFaqsByCategory();
  const categories = Object.keys(grouped);

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <header>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Perguntas Frequentes</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-white/60">
          Encontre respostas rápidas às dúvidas mais comuns sobre o {site.name}, as ofertas de cassino online em
          Portugal, requisitos de bónus e jogo responsável. Se não encontrar o que procura,{" "}
          <Link href="/contacto" className="font-medium text-emerald-glow underline underline-offset-2">
            contacte-nos
          </Link>
          .
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="font-display text-lg font-bold text-emerald-glow">{category}</h2>
            <div className="mt-4">
              <Faq items={grouped[category]} />
            </div>
          </section>
        ))}
      </div>

      <section className="mt-14 rounded-2xl border border-white/10 bg-surface-elevated p-6">
        <h2 className="font-display text-lg font-bold text-white">Ainda tem dúvidas?</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          A nossa equipa está disponível para esclarecer questões sobre avaliações, parcerias ou reporte de
          imprecisões. Envie-nos uma mensagem através da página de contacto ou por e-mail para{" "}
          <strong className="text-white">{site.email}</strong>.
        </p>
        <Link
          href="/contacto"
          className="mt-5 inline-flex rounded-full bg-emerald-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark"
        >
          Ir para contacto
        </Link>
      </section>
    </div>
  );
}
