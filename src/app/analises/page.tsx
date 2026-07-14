import type { Metadata } from "next";
import { getCasinos, getTopCasinos, site } from "@/lib/casinos";
import { PageHeader } from "@/components/layout/PageHeader";
import { CasinoPodium } from "@/components/casino/CasinoPodium";
import { CasinoRankCard } from "@/components/casino/CasinoRankCard";

export const metadata: Metadata = {
  title: "Análises de cassinos online",
  description:
    "Análises detalhadas e independentes dos melhores cassinos online licenciados pelo SRIJ em Portugal. Compare bónus, jogos e velocidade de pagamento.",
  alternates: { canonical: "/analises" },
};

export default function AnalisesPage() {
  const casinos = getCasinos();
  const top = getTopCasinos(3);

  return (
    <>
      <PageHeader
        eyebrow="Ranking completo"
        title="Análises de cassinos online em Portugal"
        description="Testámos e comparámos cada operador licenciado pelo SRIJ. Comece pelo pódio e explore a lista completa abaixo."
        breadcrumbs={[
          { href: "/", label: "Início" },
          { href: "/analises", label: "Cassinos" },
        ]}
      >
        <CasinoPodium casinos={top} />
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-ink">Todos os cassinos avaliados</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          Lista ordenada pela classificação global da nossa equipa editorial. Atualizada em julho de 2026.
        </p>
        <div className="mt-8 space-y-4">
          {casinos.map((casino, i) => (
            <CasinoRankCard key={casino.id} casino={casino} rank={i + 1} />
          ))}
        </div>
        <p className="mt-8 rounded-2xl bg-emerald-brand/[0.05] p-4 text-center text-xs leading-relaxed text-ink/55">
          <strong className="text-emerald-dark">Divulgação:</strong> O {site.name} pode receber comissões dos
          operadores listados. Todas as análises são independentes e destinam-se a maiores de {site.minAge} anos.
        </p>
      </section>
    </>
  );
}
