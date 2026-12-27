"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  TrendingDown,
  Trophy,
} from "lucide-react";
import { WHATSAPP_DISPLAY } from "@/data/storeData";

export function HeroSection() {
  return (
    <section className="pt-5 sm:pt-7 pb-6">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.09] bg-[#0D1017] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero-ff-evo.jpg"
              alt="Kacherito Gammer Free Fire Evolutiva y Diamantes"
              className="h-full w-full object-cover object-center lg:object-right opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070A] via-[#06070A]/92 to-[#06070A]/45" />
            <div className="absolute inset-0 bg-tactical-grid opacity-30" />
          </div>

          <div className="relative z-10 p-6 sm:p-9 lg:px-11 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Bold Headline & Value Proposition */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#E5B23A]/15 border border-[#E5B23A]/40 px-2.5 py-1 text-[#E5B23A] uppercase tracking-wider text-[11px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5B23A]" />
                  Free Fire · Arequipa y Todo el Perú
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/12 border border-emerald-500/35 px-2.5 py-1 text-emerald-400 text-[11px]">
                  <TrendingDown className="w-3.5 h-3.5" />
                  Ahorra hasta S/ 88 vs PagoStore
                </span>
                <span className="hidden sm:inline text-slate-400 font-semibold">
                  WhatsApp {WHATSAPP_DISPLAY}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black uppercase tracking-tight leading-[1.04] text-white">
                  CON{" "}
                  <span className="text-[#E5B23A]">KACHERITO GAMMER</span>{" "}
                  RECARGAS Y TU EVOLUTIVA LA SACAS A LA PRIMERA
                </h1>
                <p className="text-sm sm:text-base font-medium text-slate-300 max-w-2xl leading-relaxed">
                  Diamantes en soles mucho más baratos que en PagoStore oficial.{" "}
                  <strong className="text-white font-bold">
                    Todas las recargas se hacen previa consulta y verificación de
                    tu ID por WhatsApp
                  </strong>{" "}
                  (en especial la promo de 1ra Recarga) pagando con{" "}
                  <strong className="text-white font-bold">Yape o BCP</strong>.
                </p>
              </div>

              {/* Bold Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#E5B23A]" />
                  Previa consulta de ID
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#E5B23A]" />
                  Entrega en 1–2 min
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Solo Yape y BCP
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/ranking"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white hover:text-[#E5B23A] transition-colors"
                >
                  <Trophy className="w-4 h-4 text-[#E5B23A]" />
                  Ver Top Recargadores
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/ayuda"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                >
                  Calificar con estrellitas
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Price Comparison Highlight Box */}
            <div className="hidden lg:flex lg:col-span-4 justify-end">
              <div className="w-72 rounded-xl bg-[#0B0E15]/95 border border-white/12 p-4 space-y-3.5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <span className="font-display text-[11px] font-black uppercase tracking-wider text-[#E5B23A]">
                    PROMO ESTRELLA · 1RA RECARGA
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="h-16 w-16 rounded-xl overflow-hidden border border-white/10 bg-[#06070A] shrink-0">
                    <img
                      src="/images/diamond-vault.jpg"
                      alt="6,160 Diamantes Free Fire"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display text-xl font-black text-white leading-none">
                      6,160 💎
                    </p>
                    <p className="text-xs text-slate-500 line-through mt-1 font-semibold">
                      PagoStore: S/ 193.00
                    </p>
                    <p className="font-display text-2xl font-black text-white leading-tight mt-0.5">
                      S/ 105.00
                    </p>
                  </div>
                </div>

                <div className="rounded-lg bg-emerald-500/12 border border-emerald-500/35 px-3 py-2 text-center">
                  <p className="font-display text-xs font-black uppercase tracking-wide text-emerald-400">
                    ¡AHORRAS S/ 88.00 VS PAGOSTORE!
                  </p>
                  <p className="text-[10px] font-medium text-emerald-200/80 mt-0.5">
                    Sujeto a consulta previa de ID por WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
