import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";
import { isProductionDeployment, siteOrigin } from "./src/lib/seo";
import { securityHeaders } from "./src/lib/security-policy";

const localDevHosts = Object.values(networkInterfaces()).flatMap((addresses) =>
  (addresses ?? []).filter((address) => address.family === "IPv4" && !address.internal).map((address) => address.address),
);

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" && process.env.VERCEL !== "1" && process.env.ANALYTICS_TAG_ASSISTANT === "true" ? ".next-tag-assistant" : ".next",
  agentRules: false,
  images: { qualities: [75, 90] },
  outputFileTracingIncludes: {
    "/blog/[[...path]]": ["./content/blog/**/*"],
    "/revision-blog/[[...path]]": ["./content/blog/**/*"],
    "/api/blog-images/[image]": ["./content/blog/**/*"],
    "/sitemap.xml": ["./content/blog/**/*"],
  },
  outputFileTracingExcludes: {
    "/*": ["./**/*.zip", "./**/*.bundle", "./**/*.tar", "./**/*.tar.gz", "./**/*respaldo*/**", "./backups/**/*", "./.env*", "./.vercel/**/*", "./docs/**/*", "./tests/**/*", "./GESTION_BLOG.md"],
  },
  allowedDevOrigins: ["127.0.0.1", ...localDevHosts],
  async headers() {
    return [{
      source: "/revision-blog/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }, { key: "Cache-Control", value: "private, no-store" }],
    }, {
      source: "/:path*",
      headers: securityHeaders(process.env.NODE_ENV === "development", process.env.VERCEL_ENV === "preview"),
    }, {
      source: "/:path*",
      // Generated production URLs must also stay out of the index. The real
      // domain remains indexable; previews (including custom hosts) never are.
      ...(isProductionDeployment() ? { has: [{ type: "host" as const, value: "(?!automatizza\\.es$).*" }] } : {}),
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }, {
      source: "/propuestas/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }, { key: "Cache-Control", value: "private, no-store" }, { key: "Referrer-Policy", value: "no-referrer" }],
    }];
  },
  async redirects() {
    if (!isProductionDeployment()) return [];
    return [{
      source: "/:path*",
      has: [{ type: "host" as const, value: "(?:www\\.automatizza\\.es|automatizza-web\\.vercel\\.app)" }],
      destination: `${siteOrigin}/:path*`,
      permanent: true,
    }];
  },
};

export default nextConfig;
