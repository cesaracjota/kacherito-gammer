import { TrustAndFaqSection } from "@/components/TrustAndFaqSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Reseñas, Calificaciones y Ayuda | Recargas Free Fire Perú",
  description:
    "Opiniones con estrellas y preguntas frecuentes sobre cómo recargar diamantes Free Fire en Arequipa y todo el Perú pagando con Yape y BCP previa consulta de ID.",
  path: "/ayuda",
});

export default function AyudaPage() {
  return <TrustAndFaqSection />;
}
