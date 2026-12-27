import type { Metadata, Viewport } from "next";
import { Montserrat, Outfit } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import { SEO_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Kacherito Gammer | Recargar Diamantes Free Fire Perú y Arequipa con Yape y BCP",
    template: "%s | Kacherito Gammer Perú",
  },
  description:
    "Compra y recarga diamantes Free Fire en Arequipa y todo el Perú más barato que en PagoStore. Paga fácil con Yape y BCP en soles, consulta previa de ID, Pase Booyah y promo de 1ra Recarga.",
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "gaming",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "es-PE": SITE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/images/logo-k-red.jpg", type: "image/jpeg" }],
    apple: [{ url: "/images/logo-k-red.jpg", type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: SITE_URL,
    siteName: SITE_NAME,
    title:
      "Kacherito Gammer | Diamantes Free Fire en Arequipa y Perú (Yape y BCP)",
    description:
      "Con Kacherito Gammer recargas y tu Evolutiva la sacas a la primera. Ahorra hasta S/ 88 frente a PagoStore Garena con Yape y BCP.",
    images: [
      {
        url: "/images/hero-ff-evo.jpg",
        width: 1200,
        height: 630,
        alt: "Kacherito Gammer — Recargas de Diamantes Free Fire en Arequipa y todo el Perú",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kacherito Gammer | Diamantes Free Fire Perú y Arequipa (Yape y BCP)",
    description:
      "Recargas rápidas de diamantes Free Fire en soles peruanos, más baratas que PagoStore oficial.",
    images: ["/images/hero-ff-evo.jpg"],
  },
  other: {
    "geo.region": "PE-ARE",
    "geo.placename": "Arequipa, Perú",
    "geo.position": "-16.409047;-71.537451",
    ICBM: "-16.409047, -71.537451",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={`${montserrat.variable} ${outfit.variable} dark`}
    >
      <body className="bg-[#06070A] text-slate-100 font-sans antialiased selection:bg-[#FF2A4B]/30 selection:text-white overflow-x-hidden">
        <JsonLdSchema />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
