import Link from "next/link";
import { getCasinos, getFaqs, site } from "@/lib/casinos";
import { OfferCard } from "@/components/casino/OfferCard";
import { HowItWorks } from "@/components/home/HowItWorks";
import { StatsBanner } from "@/components/home/StatsBanner";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Faq } from "@/components/ui/Faq";

export default function HomePage() {
  const casinos = getCasinos();
  const faqs = getFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Melhores ofertas de cassino em Portugal",
    itemListElement: casinos.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `https://${site.domain}/casinos/${c.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-white/10 bg-ink pb-6 pt-8 sm:pb-8 sm:pt-10">
        <div className="emerald-radial absolute inset-0" aria-hidden />
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-4 py-1.5 text-xs font-semibold text-emerald-glow">
            Atualizado para Portugal
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            As Melhores Ofertas de <span className="gold-text">Cassino</span> em Portugal
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Compare os cassinos online premium mais seguros e recomendados. Escolha com total confiança utilizando as
            análises detalhadas da nossa equipa especializada.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6 sm:py-8">
        {casinos.map((casino, i) => (
          <OfferCard key={casino.id} casino={casino} rank={i + 1} />
        ))}
      </section>

      <HowItWorks />
      <StatsBanner />
      <WhyChooseUs />

      <section className="border-t border-white/10 bg-ink-soft py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Perguntas Frequentes</h2>
            <Link href="/faq" className="text-sm font-semibold text-emerald-glow hover:text-emerald-brand">
              Ver todas →
            </Link>
          </div>
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
