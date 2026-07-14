import type { Metadata } from "next";
import { site } from "@/lib/casinos";

export const metadata: Metadata = {
  title: "Termos e Condições",
  description: `Termos e condições de utilização do ${site.name}.`,
  alternates: { canonical: "/termos-e-condicoes" },
  robots: { index: true, follow: false },
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Termos e Condições</h1>
      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-white/65 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_strong]:text-white">
        <p><strong>Última atualização:</strong> julho de 2026</p>
        <h2>1. Aceitação dos termos</h2>
        <p>
          Ao aceder e utilizar o {site.name} ({site.domain}), o utilizador aceita os presentes termos e condições.
        </p>
        <h2>2. Natureza informativa</h2>
        <p>
          O {site.name} é um site de informação e comparação. Não operamos jogos de azar, não aceitamos apostas nem
          processamos pagamentos.
        </p>
        <h2>3. Restrição de idade</h2>
        <p>
          O conteúdo destina-se exclusivamente a maiores de {site.minAge} anos. O jogo a dinheiro pode causar
          dependência; jogue com responsabilidade.
        </p>
        <h2>4. Divulgação de afiliação</h2>
        <p>
          Podemos receber comissões dos operadores listados quando um utilizador se regista através dos nossos links.
          Este modelo não influencia a imparcialidade das nossas análises.
        </p>
        <h2>5. Limitação de responsabilidade</h2>
        <p>
          O {site.name} não se responsabiliza por eventuais perdas resultantes da utilização de informação contida no
          site ou da atividade em cassinos de terceiros.
        </p>
        <p>Para questões, contacte <strong>{site.email}</strong>.</p>
      </div>
    </section>
  );
}
