import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/analises", destination: "/", permanent: true },
      { source: "/bonus", destination: "/", permanent: true },
      { source: "/metodos-pagamento", destination: "/", permanent: true },
      { source: "/guias", destination: "/", permanent: true },
      { source: "/como-avaliamos", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
