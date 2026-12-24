import type { Metadata } from "next";

const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "NYMO Psychiatry: practice management and clinical software for psychiatry" };

/** Per-page metadata: title, description, canonical URL and Open Graph, or noindex. */
export function pageMeta({ path, title, description, noindex = false }: { path: string; title: string; description: string; noindex?: boolean }): Metadata {
  // WordPress theme build: the theme writes these tags itself, from Yoast SEO when it is active
  // (wordpress/theme/seo.php). The page carries only a title placeholder, and the wording goes to
  // .next-wp-seo/ for scripts/build-wp.mjs to pack as the theme's starting values.
  if (process.env.NYMO_WP === "1") {
    const fs = process.getBuiltinModule("node:fs");
    fs.mkdirSync(".next-wp-seo", { recursive: true });
    fs.writeFileSync(`.next-wp-seo/${path.replace(/\//g, "") || "home"}.json`, JSON.stringify({ path, title, description, noindex }));
    return { title: { absolute: `%NYMO_TITLE:${path}%` }, description: null };
  }
  return {
    title: { absolute: title },
    description,
    alternates: noindex ? undefined : { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: "website", title, description, url: path, locale: "en_GB", siteName: "NYMO Psychiatry", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
