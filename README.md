# Top Cassinos — top-cassinos.com

Site afiliado multi-página de comparação de **cassinos online** para **Portugal** (conteúdo em português de Portugal), construído com **Next.js 16 (App Router)**, **TypeScript** e **Tailwind CSS v4**.

## Destaques

- **Marcas/partners acima da dobra** — o ranking de cassinos aparece no ecrã sem necessidade de scroll (na página inicial e em cada página interior).
- **Arquitetura de nível sénior** — separação clara entre dados, camada de acesso, componentes de UI, componentes de domínio e páginas.
- **Fonte única de dados** — todas as marcas em exibição vivem em [`src/data/data.json`](src/data/data.json).
- **Conformidade com a política do Google Ads** para conteúdo de jogo:
  - Verificação de idade (age gate 18+).
  - Banner de consentimento de cookies.
  - Divulgação de afiliação/publicidade em todas as páginas relevantes.
  - Mensagens de jogo responsável + recursos oficiais (SICAD 1414, jogoresponsavel.pt, SRIJ).
  - Páginas legais: Política de Privacidade, Termos e Condições, Jogo Responsável.
  - Links de saída dos operadores com `rel="sponsored nofollow noopener"`.
- **SEO** — metadata por página, Open Graph, `sitemap.xml`, `robots.txt` e dados estruturados JSON-LD.
- **Paleta Emerald + Gold (Premium).**

## Estrutura do projeto

```
src/
├─ app/
│  ├─ layout.tsx                 # Layout raiz (fontes, metadata, header/footer, age gate, cookies)
│  ├─ page.tsx                   # Página inicial (brands acima da dobra)
│  ├─ analises/                  # Ranking + pódio de cassinos
│  ├─ casinos/[slug]/            # Análise individual (SSG via generateStaticParams)
│  ├─ bonus/                     # Grelha de bónus
│  ├─ metodos-pagamento/         # Comparação de métodos de pagamento
│  ├─ guias/                     # Guias educativos
│  ├─ sobre-nos/ · contacto/ · como-avaliamos/
│  ├─ jogo-responsavel/ · politica-de-privacidade/ · termos-e-condicoes/
│  ├─ sitemap.ts · robots.ts · not-found.tsx
│  └─ globals.css                # Tema Tailwind v4 (@theme) + paleta de cores
├─ components/
│  ├─ layout/                    # Header, Footer, AgeGate, CookieConsent, PageHeader
│  ├─ casino/                    # CasinoRankCard, CasinoMiniRow, CasinoPodium
│  ├─ ui/                        # Button, StarRating, BrandLogo, Icons, Faq, Prose, ...
│  ├─ home/Hero.tsx
│  └─ ContactForm.tsx
├─ data/
│  └─ data.json                  # ⭐ Dados das marcas em exibição + configuração do site
└─ lib/
   ├─ types.ts                   # Tipos TypeScript
   └─ casinos.ts                 # Camada de acesso aos dados
```

## Paleta de cores

| Token              | Hex       |
| ------------------ | --------- |
| Emerald (CTA)      | `#0F8F74` |
| Dark Emerald       | `#066B57` |
| Gold               | `#D4AF37` |
| White              | `#FFFFFF` |
| Dark (ink)         | `#101010` |

Definida em `src/app/globals.css` através de `@theme` (Tailwind v4).

## Como executar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # servir o build
npm run lint     # ESLint
```

## Gerir as marcas em exibição

Edite [`src/data/data.json`](src/data/data.json). Cada entrada em `casinos` gera automaticamente:

- a sua posição no ranking (ordenado por `rating`);
- uma página de análise em `/casinos/{slug}` (gerada estaticamente);
- entradas no `sitemap.xml`.

> **Aviso legal:** As marcas incluídas são exemplos fictícios para demonstração. Substitua por operadores reais licenciados pelo SRIJ e pelos respetivos links de afiliado antes de colocar em produção.
