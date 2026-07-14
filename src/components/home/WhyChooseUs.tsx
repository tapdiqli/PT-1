import { ShieldIcon, BoltIcon, StarBadgeIcon } from "@/components/ui/Icons";

const benefits = [
  {
    icon: ShieldIcon,
    title: "100% Seguro",
    text: "Apenas recomendamos cassinos verificados e licenciados pelo SRIJ, garantindo a proteção dos seus dados.",
  },
  {
    icon: StarBadgeIcon,
    title: "Qualidade Premium",
    text: "A nossa equipa analisa rigorosamente todas as ofertas para garantir que obtém apenas o melhor serviço possível.",
  },
  {
    icon: BoltIcon,
    title: "Acesso Imediato",
    text: "Compare opções rapidamente e aceda aos cassinos de forma instantânea e sem complicações.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-ink py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Porquê Escolher a Nossa Plataforma?</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-white/10 bg-surface-elevated p-6 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-brand/15 text-emerald-glow">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-base font-bold text-white">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
