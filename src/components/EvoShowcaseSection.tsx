"use client";

import React, { useState } from "react";
import { Flame, Sparkles, Crosshair, Plus, ChevronRight } from "lucide-react";
import {
  CATALOG_ITEMS,
  CatalogItem,
  formatNumber,
  formatSoles,
} from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { DiamondIcon } from "./DiamondIcon";

export function EvoShowcaseSection() {
  const { addItem, openQuoteModal } = useStore();
  const [clickedId, setClickedId] = useState<string | null>(null);
  const evoPacks = CATALOG_ITEMS.filter((p) => p.mode === "evolutivas");

  const handleSelectEvo = (pack: CatalogItem) => {
    setClickedId(pack.id);
    addItem(pack.id);
    setTimeout(() => {
      setClickedId(null);
      openQuoteModal();
    }, 280);
  };

  return (
    <section className="py-10 sm:py-14 relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden border border-white/[0.09] bg-[#0D1017]">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/evo-weapon.jpg"
              alt="Arma Evolutiva Legendaria Free Fire - Kacherito Gammer"
              className="h-full w-full object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06070A] via-[#06070A]/92 to-[#06070A]/55" />
          </div>

          <div className="relative z-10 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-widest text-[#FF2A4B]">
                  <Flame className="w-4 h-4" />
                  Zona Evolutiva · Ruleta Mágica
                </span>

                <h1 className="font-display text-3xl sm:text-4xl font-black uppercase leading-[1.06] text-white">
                  &ldquo;CON{" "}
                  <span className="text-[#FF2A4B]">KACHERITO GAMMER</span>{" "}
                  RECARGAS Y TU EVOLUTIVA LA SACAS A LA PRIMERA&rdquo;
                </h1>

                <p className="text-sm sm:text-[15px] font-medium text-slate-300 leading-relaxed">
                  Combos en soles mucho más baratos que PagoStore oficial para
                  que gires en{" "}
                  <strong className="text-white">Ruleta Mágica</strong> o subas
                  tu arma Evolutiva pagando con{" "}
                  <strong className="text-white">Yape o BCP</strong> previa
                  consulta de ID.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl bg-[#0D1017]/95 border border-white/[0.08] p-3.5">
                    <div className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase text-[#FF2A4B]">
                      <Crosshair className="w-4 h-4" /> Packs Exactos
                    </div>
                    <p className="text-[11px] font-medium text-slate-400 mt-1">
                      Pensados para eventos y ruletas activas.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0D1017]/95 border border-white/[0.08] p-3.5">
                    <div className="flex items-center gap-1.5 font-display text-xs font-extrabold uppercase text-emerald-400">
                      <Sparkles className="w-4 h-4" /> Ahorro Real
                    </div>
                    <p className="text-[11px] font-medium text-slate-400 mt-1">
                      Ahorra hasta S/ 65.00 frente a PagoStore.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {evoPacks.map((pack) => {
                  const savings =
                    pack.pagostorePen && pack.pagostorePen > pack.pricePen
                      ? pack.pagostorePen - pack.pricePen
                      : 0;
                  return (
                    <div
                      key={pack.id}
                      className={`catalog-card rounded-xl p-5 flex flex-col justify-between relative ${
                        clickedId === pack.id ? "animate-buy-pulse" : ""
                      }`}
                    >
                      {savings > 0 && (
                        <span className="absolute -top-2.5 right-3 rounded-md bg-emerald-500 px-2.5 py-0.5 font-display text-[10px] font-black text-[#06070A]">
                          AHORRAS {formatSoles(savings)}
                        </span>
                      )}

                      <div>
                        <span className="font-display text-[11px] font-extrabold uppercase tracking-wider text-[#FF2A4B]">
                          {pack.unitLabel}
                        </span>

                        <h2 className="font-display text-lg font-black text-white leading-tight mt-1">
                          {pack.title}
                        </h2>

                        {pack.totalAmount && (
                          <div className="mt-3.5 flex items-center gap-1.5">
                            <DiamondIcon className="w-5 h-5" />
                            <span className="font-display text-2xl font-black text-white tabular-nums">
                              {formatNumber(pack.totalAmount)}
                            </span>
                          </div>
                        )}

                        {pack.pagostorePen && (
                          <p className="text-[11px] font-semibold text-slate-500 mt-1">
                            PagoStore:{" "}
                            <span className="line-through text-slate-400">
                              {formatSoles(pack.pagostorePen)}
                            </span>
                          </p>
                        )}

                        <p className="text-xs font-medium text-slate-400 mt-2 leading-relaxed">
                          {pack.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/[0.08] space-y-3">
                        <span className="block font-display text-2xl font-black text-white tabular-nums">
                          {formatSoles(pack.pricePen)}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleSelectEvo(pack)}
                          className="btn-buy-primary w-full py-2.5 px-3 rounded-lg font-display text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          Comprar combo
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
