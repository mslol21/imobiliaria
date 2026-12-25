import type { MetadataRoute } from "next";
import { getPublicProperties } from "@/services/property.service";
import { siteUrl, shouldIndexSite } from "@/lib/seo";

const publicPaths = ["/", "/comprar", "/alugar", "/imoveis", "/sobre", "/contato", "/anunciar", "/privacidade"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!shouldIndexSite()) return [];

  const staticRoutes: MetadataRoute.Sitemap = publicPaths.map((path) => ({
    url: siteUrl(path),
  }));
  const properties: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  // O serviço limita porPagina a 24. Percorrer todas as páginas públicas
  // em vez de solicitar 100 e publicar apenas os primeiros 24 imóveis.
  try {
    let totalPages = 1;
    for (let page = 1; page <= totalPages && staticRoutes.length + properties.length < 50000; page++) {
      const result = await getPublicProperties({ pagina: page, porPagina: 24 });
      if (result.dataSource !== "supabase" || result.items.length === 0) break;
      totalPages = result.totalPages;
      for (const property of result.items) {
        if (property.is_dev_preview || !property.slug || seen.has(property.slug)) continue;
        if (staticRoutes.length + properties.length >= 50000) break;
        seen.add(property.slug);
        const lastModified = new Date(property.updated_at || property.created_at);
        properties.push({
          url: siteUrl(`/imoveis/${encodeURIComponent(property.slug)}`),
          ...(Number.isNaN(lastModified.getTime()) ? {} : { lastModified }),
        });
      }
    }
  } catch {
    // Manter páginas válidas já coletadas, sem inventar anúncios.
  }
  return [...staticRoutes, ...properties];
}
