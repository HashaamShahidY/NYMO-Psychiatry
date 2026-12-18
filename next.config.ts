import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the URLs the brief and sitemap use: /pricing/, /book-a-demo/ ...
  trailingSlash: true,
  poweredByHeader: false,
  async headers() {
    return [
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
