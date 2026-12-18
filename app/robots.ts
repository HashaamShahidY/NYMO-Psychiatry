import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site/content";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/thank-you/" }, sitemap: `${SITE.origin}/sitemap.xml` };
}
