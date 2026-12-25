import type { Metadata } from "next";
import { getSupabasePublicEnv } from "@/lib/supabase/env";

// Domínio público confirmado. Não derivar a URL canônica de aliases da Vercel
// ou de NEXT_PUBLIC_SITE_URL, que pode apontar para a antiga prévia.
export const SITE_URL = "https://imobiliaria.konnexy.com.br";
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Imóveis em Guaianases e Zona Leste de São Paulo",
};

export function siteUrl(path = "/") {
  return new URL(path, SITE_URL).href;
}

export function shouldIndexSite() {
  // No cadastro demonstrativo sem backend não há inventário confirmado.
  // Uma falha temporária de leitura das configurações não torna um site real noindex.
  return getSupabasePublicEnv().isConfigured && process.env.VERCEL_ENV !== "preview";
}

export function publicPageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: siteUrl(path) },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: siteUrl(path),
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
