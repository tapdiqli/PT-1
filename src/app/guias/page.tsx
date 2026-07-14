import type { Metadata } from "next";
import { getGuides, getTopCasinos } from "@/lib/casinos";
import { PageHeader } from "@/components/layout/PageHeader";
import { CasinoMiniRow } from "@/components/casino/CasinoMiniRow";
import { GuideIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Guias de cassino online",
  description:
    "Guias educativos sobre como escolher um cassino seguro, entender bónus, métodos de pagamento e jogo responsável em Portugal.",
  alternates: { canonical: "/guias" },
};

const guideBodies: Record<string, string[]> = {
  "como-escolher-cassino": [
    "Antes de se registar num cassino online, confirme sempre que o operador possui uma licença válida do Serviço de Regulação e Inspeção de Jogos (SRIJ). A licença garante que o cassino cumpre as regras de proteção do jogador em Portugal.",
    "Verifique também a existência de encriptação SSL, políticas claras de privacidade e a disponibilidade de ferramentas de jogo responsável, como limites de depósito e autoexclusão.",
  ],
  "entender-bonus": [
    "O requisito de aposta (wagering) indica quantas vezes precisa de apostar o valor do bónus antes de poder levantar os ganhos. Um wagering de 35x num bónus de €100 significa €3500 em apostas.",
    "Preste atenção ao prazo para cumprir o requisito, à contribuição de cada tipo de jogo e ao montante máximo convertível. Estes detalhes determinam o valor real da oferta.",
  ],
  "metodos-pagamento-portugal": [
    "Em Portugal, o MB WAY e o Multibanco são os métodos mais utilizados pela sua rapidez e conveniência. As carteiras digitais como PayPal e Skrill oferecem levantamentos particularmente rápidos.",
    "Compare limites mínimos, comissões e prazos antes de escolher. Os melhores cassinos não cobram taxas sobre levantamentos.",
  ],
  "jogo-responsavel-guia": [
    "Defina limites de tempo e de dinheiro antes de começar a jogar e nunca tente recuperar perdas. Encare o jogo como uma forma de entretenimento, não como fonte de rendimento.",
    "Todos os cassinos licenciados oferecem ferramentas de autoexclusão e limites de depósito. Se sentir que perdeu o controlo, contacte a linha SICAD (1414) ou visite jogoresponsavel.pt.",
  ],
};

export default function GuidesPage() {
  const guides = getGuides();
  const top = getTopCasinos(3);

  return (
    <>
      <PageHeader
        eyebrow="Centro de conhecimento"
        title="Guias para jogar de forma informada"
        description="Conteúdos educativos, escritos pela nossa equipa, para o ajudar a tomar decisões seguras e conscientes."
        breadcrumbs={[
          { href: "/", label: "Início" },
          { href: "/guias", label: "Guias" },
        ]}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          {guides.map((g) => (
            <article
              id={g.slug}
              key={g.slug}
              className="scroll-mt-24 rounded-3xl border border-black/5 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-brand to-emerald-dark text-white">
                  <GuideIcon name={g.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-ink">{g.title}</h2>
                  <span className="text-xs text-ink/45">{g.readingTime} de leitura</span>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {(guideBodies[g.slug] ?? [g.excerpt]).map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-ink/70">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-3xl border border-black/5 bg-white p-4 shadow-sm">
            <h3 className="px-1 pb-3 font-display text-sm font-bold uppercase tracking-wider text-emerald-dark">
              Cassinos recomendados
            </h3>
            <div className="space-y-2.5">
              {top.map((c, i) => (
                <CasinoMiniRow key={c.id} casino={c} rank={i + 1} />
              ))}
            </div>
            <p className="px-1 pt-3 text-center text-[10px] text-ink/40">18+ | Aplicam-se T&C</p>
          </div>
        </aside>
      </div>
    </>
  );
}
