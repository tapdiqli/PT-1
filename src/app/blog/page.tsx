import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts, site } from "@/lib/casinos";

export const metadata: Metadata = {
  title: "Blog",
  description: `Artigos, guias e tendências sobre cassinos online em Portugal — escrito pela equipa editorial do ${site.name}.`,
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <header>
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Blog</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-white/60">
          Guias práticos, análises de tendências e conselhos para jogar de forma informada nos cassinos online
          licenciados em Portugal. Conteúdo atualizado pela equipa editorial do {site.name}.
        </p>
      </header>

      <div className="mt-10 space-y-5">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl border border-white/10 bg-surface-elevated p-6 transition-all hover:border-emerald-brand/30 hover:shadow-[0_8px_40px_-16px_rgba(15,143,116,0.2)]"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-emerald-brand/15 px-2.5 py-0.5 font-semibold text-emerald-glow">
                {post.category}
              </span>
              <span className="text-white/40">{formatDate(post.publishedAt)}</span>
              <span className="text-white/30">·</span>
              <span className="text-white/40">{post.readingTime} de leitura</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-white group-hover:text-emerald-glow">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{post.excerpt}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-white/40">{post.author}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="text-sm font-semibold text-emerald-glow transition-colors hover:text-emerald-brand"
              >
                Ler artigo →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
