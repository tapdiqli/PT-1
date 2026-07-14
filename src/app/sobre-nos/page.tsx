import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/casinos";
import { ShieldIcon, StarBadgeIcon, BoltIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description: `Conheça a missão, os valores e a metodologia do ${site.name} — a sua fonte de confiança para comparar ofertas de cassino online em Portugal.`,
  alternates: { canonical: "/sobre-nos" },
};

const values = [
  {
    icon: ShieldIcon,
    title: "Independência editorial",
    text: "As nossas classificações baseiam-se em critérios objetivos. Parcerias comerciais nunca determinam a posição de um operador no ranking.",
  },
  {
    icon: StarBadgeIcon,
    title: "Rigor na análise",
    text: "Cada cassino é avaliado com base em dezenas de parâmetros — desde a licença SRIJ até à velocidade real dos levantamentos.",
  },
  {
    icon: BoltIcon,
    title: "Informação atualizada",
    text: "Revemos bónus, termos e condições regularmente para garantir que só apresentamos ofertas ativas e verificadas.",
  },
];

const criteria = [
  { label: "Licença e segurança", weight: "25%" },
  { label: "Bónus e valor real", weight: "20%" },
  { label: "Variedade de jogos", weight: "20%" },
  { label: "Velocidade de pagamento", weight: "15%" },
  { label: "Apoio ao cliente", weight: "10%" },
  { label: "Experiência móvel", weight: "10%" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <header>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Sobre Nós</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-white/60">
          O {site.name} nasceu com um propósito claro: tornar o mercado de cassinos online em {site.country} mais
          transparente, acessível e seguro para todos os jogadores.
        </p>
      </header>

      <div className="mt-10 space-y-10 text-[15px] leading-relaxed text-white/65 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_strong]:text-white [&_a]:text-emerald-glow [&_a]:underline [&_a]:underline-offset-2">
        <section>
          <h2>A nossa missão</h2>
          <p className="mt-3">
            Num setor com centenas de ofertas, nem sempre é fácil distinguir um operador fiável de um menos
            recomendável. O <strong>{site.name}</strong> existe para simplificar essa escolha. Somos uma plataforma de
            comparação independente que analisa, testa e classifica cassinos online licenciados pelo Serviço de
            Regulação e Inspeção de Jogos (SRIJ), apresentando-lhe apenas as opções que cumprem os nossos padrões de
            qualidade.
          </p>
          <p className="mt-3">
            Não operamos jogos de azar, não processamos pagamentos e não aceitamos apostas. O nosso papel é exclusivamente
            informativo: ajudá-lo a comparar bónus, condições, métodos de pagamento e experiência geral antes de se
            registar num operador.
          </p>
        </section>

        <section>
          <h2>O que fazemos</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Comparamos diariamente dezenas de cassinos licenciados em Portugal.</li>
            <li>Verificamos a validade dos bónus de boas-vindas e explicamos os termos de forma clara.</li>
            <li>Testamos métodos de pagamento populares como MB WAY, Multibanco e carteiras digitais.</li>
            <li>Avaliamos a qualidade do apoio ao cliente, incluindo disponibilidade em português.</li>
            <li>Publicamos guias educativos sobre jogo responsável, segurança e escolha de operadores.</li>
          </ul>
        </section>

        <section>
          <h2>Os nossos valores</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-brand/15 text-emerald-glow">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-white/55">{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Como avaliamos os cassinos</h2>
          <p className="mt-3">
            Cada operador recebe uma pontuação de 0 a 10, calculada a partir de seis categorias com pesos diferentes.
            A nossa equipa editorial testa o processo de registo, analisa os termos dos bónus e verifica a licença
            SRIJ antes de incluir qualquer cassino na nossa lista.
          </p>
          <div className="mt-5 space-y-2">
            {criteria.map((c) => (
              <div
                key={c.label}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-surface-elevated px-4 py-3"
              >
                <span className="text-sm text-white/80">{c.label}</span>
                <span className="font-display text-sm font-bold text-emerald-glow">{c.weight}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-white/50">
            As classificações são revistas mensalmente. Se um operador alterar as suas condições ou perder a licença,
            atualizamos ou removemos a respetiva entrada de imediato.
          </p>
        </section>

        <section>
          <h2>Transparência e modelo de negócio</h2>
          <p className="mt-3">
            O {site.name} é um serviço <strong>100% gratuito</strong> para os utilizadores. Para manter a plataforma
            operacional, podemos receber uma comissão dos operadores quando alguém se regista através dos nossos links
            de afiliado. Este modelo de financiamento:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Não representa qualquer custo adicional para si.</li>
            <li>Não influencia a ordem ou a imparcialidade das nossas avaliações.</li>
            <li>Está claramente divulgado em todas as páginas com ofertas promocionais.</li>
          </ul>
          <p className="mt-3">
            Acreditamos que a confiança do utilizador é o nosso maior ativo. Por isso, nunca promovemos um operador
            que não cumpra os nossos critérios mínimos de segurança e qualidade, independentemente de acordos
            comerciais.
          </p>
        </section>

        <section>
          <h2>Compromisso com o jogo responsável</h2>
          <p className="mt-3">
            O jogo deve ser sempre uma forma de entretenimento, nunca uma fonte de rendimento. Recomendamos que todos
            os utilizadores definam limites de tempo e de dinheiro antes de jogar, e que utilizem as ferramentas de
            autoexclusão disponíveis nos operadores licenciados.
          </p>
          <p className="mt-3">
            Todo o conteúdo do {site.name} destina-se exclusivamente a maiores de <strong>{site.minAge} anos</strong>.
            Se sentir que o jogo se tornou um problema, procure ajuda imediatamente:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              Linha SICAD: <strong>1414</strong> (chamada gratuita)
            </li>
            <li>
              <a href="https://www.jogoresponsavel.pt" target="_blank" rel="noopener noreferrer">
                jogoresponsavel.pt
              </a>
            </li>
            <li>
              <Link href="/jogo-responsavel">Guia de jogo responsável</Link> no nosso site
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-brand/25 bg-emerald-brand/10 p-6">
          <h2 className="!text-lg">Quer saber mais?</h2>
          <p className="mt-2 text-sm text-white/70">
            Tem questões sobre a nossa metodologia, parcerias ou reportar uma imprecisão? A nossa equipa está
            disponível através da{" "}
            <Link href="/contacto">página de contacto</Link> ou por e-mail em{" "}
            <strong>{site.email}</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
