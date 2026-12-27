import { TopRechargersRanking } from "@/components/TopRechargersRanking";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Top Recargadores Free Fire Perú y Arequipa",
  description:
    "Ranking real basado en compras confirmadas de los jugadores que más diamantes recargan en Kacherito Gammer (Arequipa y todo el Perú).",
  path: "/ranking",
});

export default function RankingPage() {
  return <TopRechargersRanking />;
}
