import type { Metadata } from "next";
import { getCasinos, getPaymentMethods } from "@/lib/casinos";
import { PageHeader } from "@/components/layout/PageHeader";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { AffiliateButton } from "@/components/ui/AffiliateButton";
import { CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Métodos de pagamento",
  description:
    "MB WAY, Multibanco, cartões e carteiras digitais: compare velocidade e disponibilidade dos métodos de pagamento nos cassinos online em Portugal.",
  alternates: { canonical: "/metodos-pagamento" },
};

export default function PaymentsPage() {
  const methods = getPaymentMethods();
  const casinos = getCasinos();

  return (
    <>
      <PageHeader
        eyebrow="Depósitos e levantamentos"
        title="Métodos de pagamento nos cassinos portugueses"
        description="Saiba quais os métodos mais rápidos e seguros para depositar e levantar, e que cassinos os suportam."
        breadcrumbs={[
          { href: "/", label: "Início" },
          { href: "/metodos-pagamento", label: "Pagamentos" },
        ]}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {methods.map((m) => (
            <div key={m.id} className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center backdrop-blur-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white font-display text-sm font-bold text-emerald-dark">
                {m.initials}
              </span>
              <span className="text-sm font-semibold text-white">{m.name}</span>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-ink">Comparação de métodos</h2>
        <div className="mt-6 overflow-x-auto rounded-3xl border border-black/5 bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 bg-ink/[0.02] text-xs uppercase tracking-wider text-ink/50">
                <th className="px-5 py-4 font-semibold">Método</th>
                <th className="px-5 py-4 font-semibold">Tipo</th>
                <th className="px-5 py-4 font-semibold">Depósito</th>
                <th className="px-5 py-4 font-semibold">Levantamento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {methods.map((m) => (
                <tr key={m.id} className="transition-colors hover:bg-emerald-brand/[0.03]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-brand/10 text-xs font-bold text-emerald-dark">
                        {m.initials}
                      </span>
                      <span className="font-semibold text-ink">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-ink/65">{m.type}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-brand/10 px-2.5 py-1 text-xs font-medium text-emerald-dark">
                      <CheckIcon className="h-3 w-3" /> {m.deposit}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-ink/65">{m.withdrawal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold text-ink">Cassinos com levantamentos rápidos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {casinos
            .filter((c) => c.payoutTime.includes("0-24") || c.payoutTime.includes("0-48"))
            .map((c) => (
              <div key={c.id} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <BrandLogo initials={c.initials} gradient={c.gradient} size="md" label={c.name} />
                  <div>
                    <p className="font-display font-bold text-ink">{c.name}</p>
                    <p className="text-xs text-ink/55">Levantamento: {c.payoutTime}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.paymentMethods.slice(0, 4).map((m) => (
                    <span key={m} className="rounded-md bg-ink/[0.04] px-2 py-1 text-xs text-ink/60">
                      {m}
                    </span>
                  ))}
                </div>
                <AffiliateButton href={c.ctaUrl} variant="primary" size="sm" className="mt-4 w-full">
                  Ver cassino
                </AffiliateButton>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
