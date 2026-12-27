import React from "react";
import Link from "next/link";
import { ShieldCheck, MessageCircle, Users } from "lucide-react";
import {
  PAYMENT_METHODS_ONLY,
  WHATSAPP_DISPLAY,
  WHATSAPP_GROUP_URL,
  buildWhatsAppUrl,
} from "@/data/storeData";
import { BrandLogoK } from "./BrandLogoK";

export function Footer() {
  const directWa = buildWhatsAppUrl(
    "¡Hola Kacherito Gammer! Quiero consultar mi ID de Free Fire para recargar por Yape o BCP.\n\nMi ID de Free Fire para verificar y confirmar es: "
  );

  return (
    <footer className="border-t border-white/[0.07] bg-[#040508] pt-12 pb-36 lg:pb-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-white/[0.07]">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandLogoK className="w-9 h-9 rounded-lg" />
              <div>
                <p className="font-display text-lg font-black uppercase tracking-tight text-white">
                  KACHERITO <span className="text-[#E5B23A]">GAMMER</span>
                </p>
                <p className="text-[11px] font-bold text-slate-500">
                  Diamantes Free Fire · Arequipa y Todo el Perú
                </p>
              </div>
            </Link>

            <p className="text-sm font-medium text-slate-400 max-w-md leading-relaxed">
              <strong className="text-white font-bold">
                &ldquo;Con Kacherito Gammer recargas y tu Evolutiva la sacas a
                la primera.&rdquo;
              </strong>{" "}
              Precios más baratos que PagoStore en soles peruanos con atención
              directa por WhatsApp ({WHATSAPP_DISPLAY}).
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-buy-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-display text-xs font-black uppercase tracking-wider"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-emerald-400 transition-colors"
              >
                <Users className="w-3.5 h-3.5" />
                Grupo WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-black uppercase tracking-[0.16em] text-slate-400">
              Páginas
            </h4>
            <ul className="space-y-2 text-sm font-semibold text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Catálogo de Diamantes
                </Link>
              </li>
              <li>
                <Link
                  href="/evolutivas"
                  className="hover:text-white transition-colors"
                >
                  Zona Evolutiva
                </Link>
              </li>
              <li>
                <Link
                  href="/ranking"
                  className="hover:text-white transition-colors"
                >
                  Top Recargadores
                </Link>
              </li>
              <li>
                <Link
                  href="/ayuda"
                  className="hover:text-white transition-colors"
                >
                  Reseñas y Ayuda
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-black uppercase tracking-[0.16em] text-slate-400">
              Medios de Pago (Soles)
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {PAYMENT_METHODS_ONLY.map((method) => (
                <div
                  key={method.name}
                  className="rounded-xl bg-[#0D1017] border border-white/[0.08] px-3.5 py-2.5"
                >
                  <p className="font-display text-sm font-black text-white flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#E5B23A]" />
                    {method.name}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {method.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#0D1017] border border-white/[0.08] p-3 flex items-center gap-2.5 text-xs font-medium text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#E5B23A] shrink-0" />
              <span>
                Recargas previa consulta y verificación de tu ID por WhatsApp.
                Jamás pedimos contraseñas.
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>
            © {new Date().getFullYear()} Kacherito Gammer. Todos los derechos
            reservados.
          </p>
          <p className="text-center sm:text-right max-w-xl">
            Kacherito Gammer es una tienda independiente de recargas digitales.
            Free Fire y sus marcas pertenecen a Garena International.
          </p>
        </div>
      </div>
    </footer>
  );
}
