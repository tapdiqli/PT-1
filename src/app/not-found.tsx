import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[50vh] items-center justify-center px-4 py-20 text-center">
      <div>
        <p className="font-display text-6xl font-bold gold-text">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">Página não encontrada</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/55">
          A página que procura não existe. Regresse à página inicial para ver as ofertas disponíveis.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex rounded-full bg-emerald-brand px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark"
        >
          Página inicial
        </Link>
      </div>
    </section>
  );
}
