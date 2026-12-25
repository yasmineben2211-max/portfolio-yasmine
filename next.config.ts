import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La page d'accueil "/" redirige vers la version française
  async redirects() {
    return [{ source: "/", destination: "/fr", permanent: false }];
  },
};

export default nextConfig;
