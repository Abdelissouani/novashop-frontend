import type { NextConfig } from "next";

/**
 * Le navigateur appelle toujours "/api/..." sur le MÊME domaine que le frontend.
 * Next.js relaie (rewrite) ces appels vers le backend Spring Boot.
 * Avantages : pas de CORS côté navigateur, URL du backend jamais codée en dur dans le JS client.
 * BACKEND_URL est lue au moment du build (elle est figée dans la sortie "standalone").
 */
const backendUrl = process.env.BACKEND_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
};

export default nextConfig;
