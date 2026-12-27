import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kacheritogammer.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Kacherito Gammer";

export const SEO_KEYWORDS = [
  "recargar diamantes free fire peru",
  "comprar diamantes free fire peru",
  "diamantes free fire arequipa",
  "recargas free fire arequipa",
  "diamantes free fire yape",
  "diamantes free fire bcp",
  "recargar diamantes free fire con yape",
  "recargas free fire baratas peru",
  "diamantes free fire mas baratos que pagostore",
  "primera recarga free fire peru",
  "pase booyah peru yape",
  "tarjeta semanal free fire peru",
  "tarjeta mensual free fire peru",
  "recargas free fire en soles",
  "recargar free fire por id peru",
  "tienda de diamantes free fire peru",
  "combos arma evolutiva free fire",
  "kacherito gammer",
];

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "es_PE",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/images/hero-ff-evo.jpg",
          width: 1200,
          height: 630,
          alt: "Kacherito Gammer — Recargas de Diamantes Free Fire en Arequipa y todo el Perú con Yape y BCP",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-ff-evo.jpg"],
    },
  };
}
