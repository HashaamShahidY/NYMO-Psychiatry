import type { Metadata } from "next";

/** Per-page metadata: title, description, canonical URL and Open Graph, or noindex. */
export function pageMeta({ path, title, description, noindex = false }: { path: string; title: string; description: string; noindex?: boolean }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: noindex ? undefined : { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: "website", title, description, url: path, locale: "en_GB" },
  };
}
