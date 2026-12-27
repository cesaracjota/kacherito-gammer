import { EvoShowcaseSection } from "@/components/EvoShowcaseSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Combos Arma Evolutiva Free Fire Perú y Arequipa",
  description:
    "Con Kacherito Gammer recargas y tu Evolutiva la sacas a la primera. Combos de diamantes en soles para Ruleta Mágica y armas Evolutivas en Arequipa y todo el Perú con Yape y BCP.",
  path: "/evolutivas",
});

export default function EvolutivasPage() {
  return <EvoShowcaseSection />;
}
