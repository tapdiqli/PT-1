import type { Metadata } from "next";
import { site } from "@/lib/casinos";
import { PageHeader } from "@/components/layout/PageHeader";
import { Prose } from "@/components/ui/Prose";

export const metadata: Metadata = {
  title: "Como avaliamos",
  description: "A metodologia transparente que usamos para avaliar e classificar cada cassino online.",
  alternates: { canonical: "/como-avaliamos" },
};

const criteria = [
  { weight: "25%", title: "Licença e segurança", text: "Licença SRIJ válida, encriptação SSL e proteção de dados." },
  { weight: "20%", title: "Bónus e promoções", text: "Valor real das ofertas, requisitos de aposta e prazos justos." },
  { weight: "20%", title: "Jogos e software", text: "Variedade, fornecedores premium e qualidade da experiência." },
  { weight: "15%", title: "Pagamentos", text: "Velocidade de levantamento e métodos populares em Portugal." },
  { weight: "10%", title: "Apoio ao cliente", text: "Disponibilidade, rapidez e suporte em português." },
  { weight: "10%", title: "Experiência móvel", text: "App e site responsivo, desempenho e usabilidade." },
];

export default function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Metodologia"
        title="Como avaliamos os cassinos"
        description="Aplicamos o mesmo processo rigoroso a todos os operadores, para que possa confiar nas nossas classificações."
        breadcrumbs={[
          { href: "/", label: "Início" },
          { href: "/como-avaliamos", label: "Como avaliamos" },
        ]}
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Prose>
          <p>
            Cada cassino recebe uma classificação de 0 a 5 estrelas, calculada a partir de seis categorias com pesos
            diferentes. A nossa equipa testa registos, depósitos, levantamentos e apoio ao cliente antes de publicar
            qualquer análise.
          </p>
        </Prose>

        <div className="mt-8 space-y-3">
          {criteria.map((c) => (
            <div key={c.title} className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-brand/10 font-display text-lg font-bold text-emerald-dark">
                {c.weight}
              </div>
              <div>
                <h3 className="font-display font-bold text-ink">{c.title}</h3>
                <p className="text-sm text-ink/65">{c.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Prose>
            <h2>Reavaliação contínua</h2>
            <p>
              As condições dos cassinos mudam. Por isso, revemos as nossas classificações regularmente e atualizamos os
              dados de bónus e pagamentos todos os meses. Se detetar uma imprecisão, agradecemos que nos{" "}
              contacte através de <strong>{site.email}</strong>.
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
