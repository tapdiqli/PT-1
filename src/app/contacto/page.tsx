import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/casinos";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Entre em contacto com a equipa do ${site.name}. Questões, sugestões, parcerias e reporte de imprecisões — respondemos em 48 horas úteis.`,
  alternates: { canonical: "/contacto" },
};

const contactReasons = [
  {
    title: "Reportar uma imprecisão",
    text: "Encontrou um bónus desatualizado, um link quebrado ou informação incorreta? Diga-nos para corrigirmos rapidamente.",
  },
  {
    title: "Sugestões e feedback",
    text: "Tem ideias para melhorar o site, novos operadores a analisar ou funcionalidades que gostaria de ver? Valorizamos a sua opinião.",
  },
  {
    title: "Parcerias comerciais",
    text: "Representa um operador licenciado pelo SRIJ e pretende ser incluído na nossa plataforma? Envie-nos os detalhes da sua proposta.",
  },
  {
    title: "Questões gerais",
    text: "Dúvidas sobre como avaliamos os cassinos, como funcionam os links de afiliado ou a nossa política editorial? Estamos aqui para esclarecer.",
  },
];

const faqs = [
  {
    q: "Quanto tempo demoram a responder?",
    a: "Respondemos a todas as mensagens no prazo máximo de 48 horas úteis (segunda a sexta-feira, das 9h às 18h, horário de Portugal continental).",
  },
  {
    q: "Posso pedir para incluir o meu cassino?",
    a: "Sim. Analisamos propostas de operadores licenciados pelo SRIJ. No entanto, a inclusão depende sempre da nossa avaliação independente — não vendemos posições no ranking.",
  },
  {
    q: "Consegue ajudar-me com problemas num cassino?",
    a: "Não. Somos um site de comparação e não temos relação operacional com os cassinos listados. Para disputas, contacte diretamente o apoio ao cliente do operador ou o SRIJ.",
  },
  {
    q: "Preciso de ajuda com o jogo. Podem ajudar?",
    a: "Não somos uma linha de apoio. Se precisa de ajuda com dependência do jogo, contacte a linha SICAD (1414) ou visite jogoresponsavel.pt.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <header>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Contacto</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-white/60">
          Tem uma questão, sugestão ou pretende reportar uma imprecisão? A nossa equipa editorial está disponível para
          o ajudar. Preencha o formulário abaixo ou envie-nos um e-mail diretamente — respondemos a todas as mensagens
          no prazo de 48 horas úteis.
        </p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {contactReasons.map((r) => (
          <div key={r.title} className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
            <h2 className="font-display text-sm font-bold text-white">{r.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{r.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="rounded-2xl border border-white/10 bg-surface-elevated p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-white">Envie-nos uma mensagem</h2>
          <p className="mt-2 text-sm text-white/50">Todos os campos são obrigatórios.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
            <h3 className="font-display text-sm font-bold text-white">Informações de contacto</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-white/45">E-mail</dt>
                <dd className="mt-0.5 font-medium text-emerald-glow">{site.email}</dd>
              </div>
              <div>
                <dt className="text-white/45">Website</dt>
                <dd className="mt-0.5 font-medium text-white">{site.domain}</dd>
              </div>
              <div>
                <dt className="text-white/45">Horário de resposta</dt>
                <dd className="mt-0.5 font-medium text-white">Seg. a Sex., 9h–18h (PT)</dd>
              </div>
              <div>
                <dt className="text-white/45">Prazo de resposta</dt>
                <dd className="mt-0.5 font-medium text-white">Até 48 horas úteis</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-gold/25 bg-gold/10 p-5">
            <h3 className="font-display text-sm font-bold text-gold">Apoio ao jogo</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Não somos uma linha de apoio. Se precisa de ajuda com dependência do jogo, contacte a linha SICAD{" "}
              <strong className="text-white">1414</strong> ou visite{" "}
              <a
                href="https://www.jogoresponsavel.pt"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-glow underline underline-offset-2"
              >
                jogoresponsavel.pt
              </a>
              .
            </p>
            <Link
              href="/jogo-responsavel"
              className="mt-3 inline-block text-sm font-medium text-emerald-glow underline underline-offset-2"
            >
              Guia de jogo responsável →
            </Link>
          </div>
        </aside>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-xl font-bold text-white">Perguntas frequentes sobre contacto</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-white/10 bg-surface-elevated p-5">
              <h3 className="font-display text-sm font-bold text-white">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-emerald-brand/25 bg-emerald-brand/10 p-6">
        <h2 className="font-display text-lg font-bold text-white">Parcerias com operadores</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Se representa um operador licenciado pelo SRIJ e pretende ser considerado para inclusão no {site.name},
          envie-nos um e-mail para <strong className="text-white">{site.email}</strong> com os seguintes detalhes:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-white/65">
          <li>Nome do operador e número de licença SRIJ</li>
          <li>Oferta de boas-vindas atual e termos principais</li>
          <li>Métodos de pagamento disponíveis em Portugal</li>
          <li>Contacto comercial para follow-up</li>
        </ul>
        <p className="mt-3 text-xs text-white/45">
          A inclusão na plataforma depende sempre da nossa avaliação editorial independente. Não garantimos posição no
          ranking nem aceitamos pagamento por classificação.
        </p>
      </section>
    </div>
  );
}
