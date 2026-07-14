import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/casinos";
import { SiteLogo } from "@/components/layout/SiteLogo";

const usefulLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/sobre-nos", label: "Sobre Nós" },
  { href: "/contacto", label: "Contacto" },
];

const legalLinks = [
  { href: "/termos-e-condicoes", label: "Termos e Condições" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
];

const regSigns = [
  {
    src: "/reg-signs/jogo-responsavel.png",
    alt: "Jogo Responsável",
    href: "https://www.jogoresponsavel.pt",
    width: 177,
    height: 88,
  },
  {
    src: "/reg-signs/icad.png",
    alt: "ICAD — Instituto para os Comportamentos Aditivos e as Dependências",
    href: "https://www.icad.pt",
    width: 256,
    height: 76,
  },
  {
    src: "/reg-signs/gordon-moody.png",
    alt: "Gordon Moody",
    href: "https://www.gordonmoody.org.uk",
    width: 201,
    height: 62,
  },
  {
    src: "/reg-signs/srij.png",
    alt: "SRIJ — Serviço de Regulação e Inspeção de Jogos",
    href: "https://www.srij.turismodeportugal.pt",
    width: 256,
    height: 140,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink-soft text-white/70">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <SiteLogo className="h-9 w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              A sua fonte de confiança para comparar as melhores ofertas de cassino online em Portugal. Garantimos
              informação transparente e atualizada.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Links Úteis</h3>
            <ul className="mt-4 space-y-2.5">
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 border-t border-white/10 pt-8 sm:gap-8">
          {regSigns.map((sign) => (
            <Link
              key={sign.src}
              href={sign.href}
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 transition-opacity hover:opacity-100"
            >
              <Image
                src={sign.src}
                alt={sign.alt}
                width={sign.width}
                height={sign.height}
                className="h-10 w-auto sm:h-12"
              />
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-center text-xs">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p className="text-white/45">
            Aviso de publicidade: Esta plataforma recebe compensação de links de afiliados. Conteúdo destinado a
            maiores de {site.minAge} anos. Jogue com responsabilidade.
          </p>
        </div>
      </div>
    </footer>
  );
}
