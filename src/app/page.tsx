import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { DiamondCatalog } from "@/components/DiamondCatalog";
import { WhatsAppGroupBanner } from "@/components/WhatsAppGroupBanner";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title:
    "Kacherito Gammer | Comprar Diamantes Free Fire en Arequipa y Perú con Yape y BCP",
  description:
    "Recarga diamantes Free Fire en soles peruanos desde S/ 3.00 (1ra Recarga previa consulta de ID) hasta 6,160 diamantes ahorrando hasta S/ 88 frente a PagoStore. Atención rápida en Arequipa y todo el Perú por Yape y BCP.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DiamondCatalog />
      <WhatsAppGroupBanner />
    </>
  );
}
