import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPosts, getBlogSlugs, site } from "@/lib/casinos";

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Artigo não encontrado" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: site.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <nav aria-label="Trilho" className="mb-6 flex items-center gap-1.5 text-xs text-white/45">
          <Link href="/" className="hover:text-emerald-glow">
            Início
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-emerald-glow">
            Blog
          </Link>
          <span>/</span>
          <span className="text-white/70">{post.category}</span>
        </nav>

        <header>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-emerald-brand/15 px-2.5 py-0.5 font-semibold text-emerald-glow">
              {post.category}
            </span>
            <span className="text-white/40">{formatDate(post.publishedAt)}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/40">{post.readingTime} de leitura</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{post.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-white/60">{post.excerpt}</p>
          <p className="mt-3 text-sm text-white/40">Por {post.author}</p>
        </header>

        <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-white/70">
          {post.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-gold/25 bg-gold/10 p-5 text-sm text-white/75">
          <strong className="text-gold">Aviso:</strong> Este artigo tem carácter informativo. O jogo a dinheiro pode
          causar dependência. Destina-se a maiores de {site.minAge} anos. Jogue com responsabilidade.
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-white/10 pt-10">
            <h2 className="font-display text-lg font-bold text-white">Artigos relacionados</h2>
            <ul className="mt-5 space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/blog/${r.slug}`}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-surface-elevated px-4 py-3 transition-colors hover:border-emerald-brand/30"
                  >
                    <span className="text-sm font-medium text-white">{r.title}</span>
                    <span className="text-emerald-glow">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </>
  );
}
