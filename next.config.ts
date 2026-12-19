import type { NextConfig } from "next";
import { redirectRules } from "./src/lib/redirects";
const config: NextConfig = {
  skipTrailingSlashRedirect: true,
  experimental: {
    // Keep /Fees and other mixed-case paths from matching lowercase redirects.
    caseSensitiveRoutes: true,
  },
  async redirects() {
    return redirectRules();
  },
  // On macOS the ISR cache can read /EN/updates from /en/updates.html
  // before the app validates the locale. Reject mixed-case language segments
  // after static routes and before dynamic ISR, without a production proxy.
  async rewrites() {
    if (process.platform !== "darwin") return [];
    return {
      beforeFiles: [],
      afterFiles: [
        {
          source: "/:language([a-z-]*[A-Z][a-zA-Z-]*)/:path*",
          destination: "/invalid-locale",
        },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com" +
              (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "") +
              "; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none';",
          },
        ],
      },
    ];
  },
};
export default config;
