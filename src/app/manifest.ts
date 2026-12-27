import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kacherito Gammer — Diamantes Free Fire Perú y Arequipa",
    short_name: "Kacherito Gammer",
    description:
      "Recargas de diamantes Free Fire en Arequipa y todo el Perú con Yape y BCP. Más barato que PagoStore.",
    start_url: "/",
    display: "standalone",
    background_color: "#06070A",
    theme_color: "#FF2A4B",
    lang: "es-PE",
    icons: [
      {
        src: "/images/logo-k-red.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
