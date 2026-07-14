import Link from "next/link";
import type { ReactNode } from "react";

interface Crumb {
  href: string;
  label: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, breadcrumbs, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-ink text-white">
      <div className="emerald-radial absolute inset-0 opacity-70" aria-hidden />
      <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        {breadcrumbs && (
          <nav aria-label="Trilho de navegação" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-white/50">
              {breadcrumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>/</span>}
                  <Link href={c.href} className="transition-colors hover:text-gold">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{eyebrow}</span>
        )}
        <h1 className="mt-2 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
