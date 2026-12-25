import type { MetadataRoute } from "next";
import { siteUrl, shouldIndexSite } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"],
    },
    // Prévia/noindex continua rastreável para que o robô leia a diretiva.
    ...(shouldIndexSite()
      ? { sitemap: siteUrl("/sitemap.xml") }
      : {}),
  };
}
