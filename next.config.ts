import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the URLs the brief and sitemap use: /pricing/, /book-a-demo/ ...
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        // Baseline security headers (QA): no framing, no MIME sniffing, no full referrers
        // to other sites, no camera/microphone/location access. Vercel adds HSTS itself.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
        ],
      },
      {
        // Staging copies on *.vercel.app must not compete with the real domain in search
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
