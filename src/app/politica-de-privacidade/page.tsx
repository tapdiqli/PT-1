import type { Metadata } from "next";
import { site } from "@/lib/casinos";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de privacidade e utilização de cookies do ${site.name}, em conformidade com o RGPD.`,
  alternates: { canonical: "/politica-de-privacidade" },
  robots: { index: true, follow: false },
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">Política de Privacidade</h1>
      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-white/65 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-white [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        <p><strong>Última atualização:</strong> julho de 2026</p>
        <h2>1. Introdução</h2>
        <p>
          A presente política descreve como o {site.name} ({site.domain}) trata os dados pessoais dos utilizadores, em
          conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD) e a legislação portuguesa aplicável.
        </p>
        <h2>2. Dados que recolhemos</h2>
        <ul>
          <li>Dados de contacto fornecidos voluntariamente (nome, e-mail) através do formulário de contacto.</li>
          <li>Dados de utilização recolhidos através de cookies e ferramentas de análise.</li>
          <li>Endereço IP e informação técnica do dispositivo e navegador.</li>
        </ul>
        <h2>3. Como utilizamos os dados</h2>
        <ul>
          <li>Responder a pedidos e comunicações.</li>
          <li>Analisar o tráfego e melhorar o conteúdo do site.</li>
          <li>Cumprir obrigações legais.</li>
        </ul>
        <h2>4. Cookies</h2>
        <p>
          Utilizamos cookies essenciais e de análise. Pode gerir as suas preferências através do banner de cookies ou
          das definições do seu navegador.
        </p>
        <h2>5. Os seus direitos</h2>
        <p>
          Tem o direito de aceder, retificar, apagar e limitar o tratamento dos seus dados. Para exercer estes
          direitos, contacte <strong>{site.email}</strong>.
        </p>
      </div>
    </section>
  );
}
