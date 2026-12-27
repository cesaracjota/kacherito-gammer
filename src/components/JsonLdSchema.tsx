import React from "react";
import {
  CATALOG_ITEMS,
  FAQ_ITEMS,
  WHATSAPP_GROUP_URL,
  WHATSAPP_NUMBER,
} from "@/data/storeData";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export function JsonLdSchema() {
  const featuredOffers = CATALOG_ITEMS.filter(
    (item) => item.mode === "regular" || item.id === "first-6160"
  ).map((item) => ({
    "@type": "Offer",
    name: item.title,
    price: item.pricePen.toFixed(2),
    priceCurrency: "PEN",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/`,
  }));

  const storeSchema = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE_NAME,
    alternateName: "Kacherito Gammer Perú",
    description:
      "Tienda peruana especializada en recargas de diamantes Free Fire, Pase Booyah, tarjetas semanales y combos de armas Evolutivas en Arequipa y todo el Perú mediante Yape y BCP.",
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-ff-evo.jpg`,
    logo: `${SITE_URL}/images/logo-k-gold.jpg`,
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: "S/ 2.60 - S/ 128.00",
    currenciesAccepted: "PEN",
    paymentAccepted: "Yape, BCP",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Arequipa",
      addressRegion: "Arequipa",
      addressCountry: "PE",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Arequipa",
      },
      {
        "@type": "Country",
        name: "Perú",
      },
    ],
    sameAs: [WHATSAPP_GROUP_URL],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catálogo de Diamantes Free Fire Perú",
      itemListElement: featuredOffers,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
