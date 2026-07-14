import { site } from "@/lib/casinos";

const steps = [
  {
    num: "1",
    title: "Compare as Opções",
    text: "Analise os cassinos listados no nosso ranking, comparando bónus, segurança e características de cada operador licenciado.",
  },
  {
    num: "2",
    title: "Escolha o Melhor",
    text: "Selecione o cassino com a pontuação mais alta ou aquele que melhor se adequa às suas preferências e estilo de jogo.",
  },
  {
    num: "3",
    title: "Aceda à Oferta",
    text: "Clique no botão para ser redirecionado com segurança e aproveitar o bónus de boas-vindas disponível.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-white/10 bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Como Funciona o {site.name}?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
          Um processo simples e transparente em apenas 3 passos para garantir que encontra a oferta perfeita para si.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="rounded-2xl border border-white/10 bg-surface-elevated p-6 text-left">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-brand font-display text-lg font-bold text-white">
                {s.num}
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
