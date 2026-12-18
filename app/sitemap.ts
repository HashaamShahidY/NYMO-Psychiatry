import type { MetadataRoute } from "next";
import { ALL_PAGES, SITE } from "@/lib/site/content";

// /thank-you/ is deliberately left out (brief: noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.map(([path]) => ({ url: SITE.origin + path }));
}
