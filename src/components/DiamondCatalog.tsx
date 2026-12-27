"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Crown,
  Flame,
  Gift,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  TrendingDown,
  Trophy,
  Zap,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  CatalogItem,
  CatalogMode,
  MAX_CART_TOTAL_ITEMS,
  PAGOSTORE_COMPARISON_ROWS,
  PAYMENT_METHODS_ONLY,
  WHATSAPP_DISPLAY,
  formatNumber,
  formatSoles,
  getMaxQtyForItem,
} from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { DiamondIcon } from "./DiamondIcon";

export interface CartEntry {
  item: CatalogItem;
  qty: number;
}

function getItemThumbnail(type: CatalogItem["imageType"]): string {
  switch (type) {
    case "cluster":
      return "/images/diamond-cluster.jpg";
    case "vault":
      return "/images/diamond-vault.jpg";
    case "evo":
      return "/images/evo-weapon.jpg";
    case "booyah":
      return "/images/booyah-emblem.jpg";
  }
}

export function DiamondCatalog() {
  const {
    mode,
    setMode,
    searchQuery,
    setSearchQuery,
    cart,
    addItem,
    removeItem,
    clearCart,
    lastAddedTick,
    limitNotice,
    openQuoteModal,
  } = useStore();

  // Track which item was just clicked for crisp visual burst animation
  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [ctaPulse, setCtaPulse] = useState(false);

  const handleAnimatedAdd = (id: string) => {
    const res = addItem(id);
    if (!res.added) return;
    setAnimatingId(id);
    setTimeout(() => {
      setAnimatingId((curr) => (curr === id ? null : curr));
    }, 650);
  };

  const handleBuyCtaClick = () => {
    setCtaPulse(true);
    setTimeout(() => setCtaPulse(false), 420);
    openQuoteModal();
  };

  const modeCards: {
    id: CatalogMode;
    title: string;
    subtitle: string;
    icon: React.ElementType;
  }[] = [
    {
      id: "regular",
      title: "Recarga ilimitada",
      subtitle: "Hasta 6,160 💎",
      icon: Sparkles,
    },
    {
      id: "primera",
      title: "1ra Recarga",
      subtitle: "Desde S/ 3 · Previa ID",
      icon: Gift,
    },
    {
      id: "evolutivas",
      title: "Combos Evolutivas",
      subtitle: "Saca a la primera",
      icon: Flame,
    },
    {
      id: "nivel",
      title: "Aumento de nivel",
      subtitle: "Paquetes Nv. 6–30",
      icon: Layers,
    },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleItems = CATALOG_ITEMS.filter((item) => {
    if (normalizedQuery) {
      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.unitLabel.toLowerCase().includes(normalizedQuery) ||
        (item.subtitle?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    }
    return item.mode === mode;
  });

  const diamondItems = visibleItems.filter(
    (i) =>
      i.section === "diamantes" ||
      i.section === "evolutivas" ||
      i.section === "nivel"
  );
  const passItems = visibleItems.filter((i) => i.section === "pase-tarjetas");
  const featuredPass = passItems.find((i) => i.featuredWide);
  const membershipCards = passItems.filter((i) => !i.featuredWide);

  const cartEntries: CartEntry[] = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = CATALOG_ITEMS.find((c) => c.id === id);
      return item ? { item, qty } : null;
    })
    .filter((entry): entry is CartEntry => entry !== null);

  const totalPen = cartEntries.reduce(
    (acc, e) => acc + e.item.pricePen * e.qty,
    0
  );
  const totalPagoStorePen = cartEntries.reduce(
    (acc, e) => acc + (e.item.pagostorePen ?? e.item.pricePen) * e.qty,
    0
  );
  const totalSavingsPen = Math.max(0, totalPagoStorePen - totalPen);
  const totalDiamonds = cartEntries.reduce(
    (acc, e) => acc + (e.item.totalAmount ?? 0) * e.qty,
    0
  );
  const totalCount = cartEntries.reduce((acc, e) => acc + e.qty, 0);

  const renderCard = (item: CatalogItem) => {
    const qty = cart[item.id] ?? 0;
    const selected = qty > 0;
    const justAdded = animatingId === item.id;
    const maxForItem = getMaxQtyForItem(item.id);
    const reachedLimit =
      qty >= maxForItem || totalCount >= MAX_CART_TOTAL_ITEMS;
    const savings =
      item.pagostorePen && item.pagostorePen > item.pricePen
        ? item.pagostorePen - item.pricePen
        : 0;

    return (
      <div
        key={item.id}
        onClick={() => handleAnimatedAdd(item.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleAnimatedAdd(item.id);
          }
        }}
        className={`relative rounded-xl p-4 cursor-pointer flex flex-col justify-between min-h-[168px] select-none ${
          selected ? "catalog-card-selected" : "catalog-card"
        } ${justAdded ? "animate-buy-pulse" : ""}`}
      >
        {/* Floating "+1 Agregado" visual feedback on click */}
        {justAdded && (
          <span className="animate-float-added pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-md bg-emerald-500 px-2.5 py-0.5 font-display text-[11px] font-black text-[#06070A] shadow-lg whitespace-nowrap">
            +1 AGREGADO ✓
          </span>
        )}

        {/* Top-Right Savings or Tag Badge */}
        {savings > 0 ? (
          <span className="absolute -top-2.5 right-3 rounded-md bg-emerald-500 px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-wide text-[#06070A] z-10 shadow-md">
            AHORRAS {formatSoles(savings)}
          </span>
        ) : (
          item.badgeText && (
            <span className="absolute -top-2.5 right-3 rounded-md bg-[#E5B23A] px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-wide text-[#06070A] z-10">
              {item.badgeText}
            </span>
          )
        )}

        {/* Top Row: Heavy Amount + Artwork */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0">
            {item.totalAmount ? (
              <div className="flex items-baseline flex-wrap gap-x-1.5">
                <span className="font-display text-[26px] font-black text-white leading-none tabular-nums tracking-tight">
                  {formatNumber(item.totalAmount)}
                </span>
                <span className="text-xs font-extrabold uppercase text-[#38BDF8]">
                  {item.unitLabel}
                </span>
              </div>
            ) : (
              <div>
                <h4 className="font-display text-base font-black text-white leading-tight">
                  {item.title}
                </h4>
                <span className="text-[11px] font-bold text-[#E5B23A]">
                  {item.unitLabel}
                </span>
              </div>
            )}

            {item.baseDiamonds && item.bonusDiamonds ? (
              <p className="mt-1.5 text-xs font-semibold text-slate-400">
                {formatNumber(item.baseDiamonds)} +{" "}
                <span className="text-white font-bold">
                  {formatNumber(item.bonusDiamonds)} Bonus
                </span>
              </p>
            ) : (
              item.subtitle && (
                <p className="mt-1.5 text-[11px] font-medium text-slate-400 leading-snug line-clamp-2">
                  {item.subtitle}
                </p>
              )
            )}

            {/* Official PagoStore Price Comparison Line */}
            {item.pagostorePen && (
              <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                PagoStore:{" "}
                <span className="line-through text-slate-400 tabular-nums">
                  {formatSoles(item.pagostorePen)}
                </span>
              </p>
            )}
          </div>

          <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden border border-white/[0.08] bg-[#06070A]">
            <img
              src={getItemThumbnail(item.imageType)}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Bottom Row: Heavy Bold Price + Animated Buy Button / Stepper */}
        <div className="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
          <div>
            <span className="font-display text-xl font-black text-white tabular-nums whitespace-nowrap">
              {formatSoles(item.pricePen)}
            </span>
          </div>

          {qty === 0 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleAnimatedAdd(item.id);
              }}
              aria-label={`Comprar ${item.title}`}
              className="btn-buy-primary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-[11px] font-black uppercase tracking-wider cursor-pointer shrink-0"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  Listo
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  Agregar
                </>
              )}
            </button>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-lg bg-[#06070A] border border-[#E5B23A] p-0.5"
            >
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Quitar ${item.title}`}
                className="h-7 w-7 rounded-md bg-white/10 hover:bg-white/20 active:scale-90 text-white flex items-center justify-center transition-transform cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-display text-xs font-black text-white min-w-[20px] text-center tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                disabled={reachedLimit}
                onClick={() => handleAnimatedAdd(item.id)}
                aria-label={`Sumar otro ${item.title}`}
                className="h-7 w-7 rounded-md bg-[#E5B23A] hover:bg-[#F2C552] active:scale-90 disabled:opacity-35 disabled:cursor-not-allowed text-[#06070A] flex items-center justify-center transition-transform cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="py-2 pb-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* ROW 1: 4 Mode Selector Cards (Clean 1-column vertical list on mobile, 2-col tablet, 4-col desktop) + Ranking Link */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
            {modeCards.map((card) => {
              const active = !normalizedQuery && mode === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setMode(card.id);
                    setSearchQuery("");
                  }}
                  className={`rounded-xl px-4 py-3.5 text-left flex items-center justify-between sm:justify-start gap-3 transition-all active:scale-[0.98] cursor-pointer border ${
                    active
                      ? "bg-[#141824] border-[#E5B23A] shadow-[0_6px_22px_rgba(229,178,58,0.16)]"
                      : "bg-[#0D1017] border-white/[0.08] hover:border-white/20 hover:bg-[#111520]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                        active
                          ? "bg-[#E5B23A] text-[#06070A]"
                          : "bg-[#161B28] text-slate-400"
                      }`}
                    >
                      <card.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs sm:text-[13px] font-extrabold uppercase tracking-tight text-white leading-tight">
                        {card.title}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 sm:hidden ${
                      active ? "text-[#E5B23A]" : "text-slate-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <Link
            href="/ranking"
            className="lg:col-span-4 rounded-xl bg-[#0D1017] border border-white/[0.09] hover:border-[#E5B23A]/60 px-4 py-3.5 flex items-center justify-between gap-3 transition-colors group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-9 w-9 rounded-lg bg-[#E5B23A]/15 border border-[#E5B23A]/35 flex items-center justify-center text-[#E5B23A] shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[10px] font-black uppercase tracking-wider text-[#E5B23A]">
                  RANKING REAL DE COMPRAS
                </p>
                <p className="text-xs font-bold text-white leading-snug">
                  Ver Top Recargadores sin cuentas falsas
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#E5B23A] transition-colors shrink-0" />
          </Link>
        </div>

        {/* ROW 2: TWO-COLUMN MAIN STOREFRONT WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 8 COLS: CATALOG PACKAGES */}
          <div className="lg:col-span-8 rounded-2xl bg-[#0A0C12] border border-white/[0.08] p-4 sm:p-6 space-y-6">
            {/* Store Header (NO Coupon Button!) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-xl bg-[#131722] border border-white/10 flex items-center justify-center shrink-0">
                  <DiamondIcon className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-white">
                    {normalizedQuery
                      ? `Resultados para "${searchQuery}"`
                      : mode === "regular"
                      ? "Catálogo de Diamantes Free Fire"
                      : mode === "primera"
                      ? "Promo 1ra Recarga · Previa Consulta de ID"
                      : mode === "evolutivas"
                      ? "Combos Especiales Arma Evolutiva"
                      : "Paquetes de Aumento de Nivel"}
                  </h2>
                  <p className="text-xs font-medium text-slate-400">
                    Precios en Soles peruanos comparados directamente con
                    PagoStore Garena
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/12 border border-emerald-500/30 px-3 py-1.5 text-[11px] font-bold text-emerald-400 self-start sm:self-auto whitespace-nowrap">
                <TrendingDown className="w-3.5 h-3.5" />
                Más barato que PagoStore
              </span>
            </div>

            {/* IMPORTANT NOTICE: PREVIA CONSULTA DE ID (especially emphasized for 1ra Recarga) */}
            <div
              className={`rounded-xl p-4 border flex items-start gap-3 ${
                mode === "primera"
                  ? "bg-[#E5B23A]/10 border-[#E5B23A]/45"
                  : "bg-[#111520] border-white/[0.08]"
              }`}
            >
              <ShieldAlert
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  mode === "primera" ? "text-[#E5B23A]" : "text-slate-300"
                }`}
              />
              <div className="text-xs leading-relaxed space-y-0.5">
                <p className="font-display font-extrabold uppercase tracking-wide text-white">
                  {mode === "primera"
                    ? "Consulta previa de ID obligatoria para 1ra Recarga"
                    : "Recargas con consulta y verificación previa de ID"}
                </p>
                <p className="text-slate-300 font-medium">
                  {mode === "primera"
                    ? "Antes de pagar por Yape o BCP, envíanos tu ID de Free Fire al WhatsApp (+51 904 137 442) para confirmar si tu cuenta aplica a estos precios promocionales de 1ra Recarga."
                    : "Selecciona tus paquetes y envíanos tu ID de Free Fire por WhatsApp para verificar tu apodo antes de pagar por Yape o BCP (especialmente si buscas la promo de 1ra Recarga)."}
                </p>
              </div>
            </div>

            {visibleItems.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <p className="font-display text-base font-black text-white">
                  No encontramos paquetes con ese filtro
                </p>
                <p className="text-xs text-slate-500">
                  Prueba buscando &ldquo;572&rdquo;, &ldquo;Pase Booyah&rdquo; o
                  &ldquo;Evolutiva&rdquo;.
                </p>
              </div>
            ) : (
              <>
                {diamondItems.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.14em] text-slate-300">
                        <DiamondIcon className="w-4 h-4" />
                        <span>
                          {mode === "evolutivas"
                            ? "COMBOS EVOLUTIVA"
                            : mode === "nivel"
                            ? "PAQUETES DE AUMENTO DE NIVEL"
                            : mode === "primera"
                            ? "DIAMANTES · PROMO 1RA RECARGA"
                            : "DIAMANTES (HASTA 6,160)"}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {diamondItems.length} paquetes
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {diamondItems.map(renderCard)}
                    </div>
                  </div>
                )}

                {passItems.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.14em] text-slate-300">
                      <Crown className="w-4 h-4 text-[#E5B23A]" />
                      <span>PASE BOOYAH Y TARJETAS</span>
                    </div>

                    {featuredPass && (
                      <div
                        onClick={() => handleAnimatedAdd(featuredPass.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleAnimatedAdd(featuredPass.id);
                          }
                        }}
                        className={`relative rounded-xl p-5 cursor-pointer transition-all border ${
                          (cart[featuredPass.id] ?? 0) > 0
                            ? "border-[#E5B23A] bg-[#141824]"
                            : "border-white/[0.09] hover:border-[#E5B23A]/65 bg-[#0D1017]"
                        } ${
                          animatingId === featuredPass.id
                            ? "animate-buy-pulse"
                            : ""
                        }`}
                      >
                        <span className="absolute -top-2.5 right-4 rounded-md bg-emerald-500 px-2.5 py-0.5 font-display text-[10px] font-black uppercase tracking-wider text-[#06070A]">
                          AHORRAS{" "}
                          {formatSoles(
                            (featuredPass.pagostorePen ?? 11.5) -
                              featuredPass.pricePen
                          )}{" "}
                          VS PAGOSTORE
                        </span>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-xl overflow-hidden border border-white/10 bg-[#06070A] shrink-0">
                              <img
                                src="/images/booyah-emblem.jpg"
                                alt="Pase Booyah Free Fire"
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-display text-xl font-black uppercase text-white">
                                {featuredPass.title}
                              </h3>
                              <p className="text-xs font-medium text-slate-400">
                                {featuredPass.subtitle}
                              </p>
                              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                                <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold uppercase">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                  DISPONIBLE
                                </span>
                                {featuredPass.pagostorePen && (
                                  <span className="text-slate-500 font-semibold">
                                    PagoStore:{" "}
                                    <span className="line-through text-slate-400">
                                      {formatSoles(featuredPass.pagostorePen)}
                                    </span>
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/[0.08]">
                            <span className="font-display text-2xl font-black text-white tabular-nums whitespace-nowrap">
                              {formatSoles(featuredPass.pricePen)}
                            </span>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAnimatedAdd(featuredPass.id);
                              }}
                              aria-label="Agregar Pase Booyah"
                              className="btn-buy-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-display text-xs font-black uppercase tracking-wider cursor-pointer shrink-0"
                            >
                              <Plus className="w-4 h-4 stroke-[3]" />
                              {(cart[featuredPass.id] ?? 0) > 0
                                ? `En pedido (${cart[featuredPass.id]})`
                                : "Agregar"}
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {membershipCards.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {membershipCards.map(renderCard)}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          {/* RIGHT 4 COLS: STICKY ORDER SUMMARY WITH LIVE PAGOSTORE SAVINGS */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[84px]">
            <div className="rounded-2xl bg-[#0D1017] border border-white/[0.09] p-5 space-y-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                <div>
                  <h3 className="font-display text-xs font-black uppercase tracking-[0.16em] text-white">
                    RESUMEN DEL PEDIDO
                  </h3>
                  <p className="text-[10px] font-semibold text-slate-500 mt-0.5">
                    {totalCount}/{MAX_CART_TOTAL_ITEMS} ítems máx. (5 máx. en 6,160 💎)
                  </p>
                </div>
                {totalCount > 0 && (
                  <button
                    type="button"
                    onClick={clearCart}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Vaciar
                  </button>
                )}
              </div>

              {limitNotice && (
                <div className="rounded-lg bg-[#E5B23A]/12 border border-[#E5B23A]/40 px-3 py-2 text-[11px] font-bold text-[#E5B23A]">
                  {limitNotice}
                </div>
              )}

              {cartEntries.length === 0 ? (
                <div className="py-6 text-center space-y-2.5">
                  <div className="mx-auto h-12 w-12 rounded-xl bg-[#141824] border border-white/[0.08] flex items-center justify-center text-[#E5B23A]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <p className="font-display text-sm font-black uppercase text-white">
                    Elige tus diamantes
                  </p>
                  <p className="text-xs font-medium text-slate-400 max-w-[240px] mx-auto leading-relaxed">
                    Toca cualquier paquete para ver cuánto ahorras frente a
                    PagoStore y confirmar por WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {cartEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-[#06070A] border border-white/[0.07] px-3 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {item.title}
                        </p>
                        <p className="font-display text-xs font-extrabold text-[#E5B23A] tabular-nums">
                          {formatSoles(item.pricePen * qty)}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Restar ${item.title}`}
                          className="h-6 w-6 rounded-md bg-white/[0.08] hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-display text-xs font-black text-white w-5 text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={
                            qty >= getMaxQtyForItem(item.id) ||
                            totalCount >= MAX_CART_TOTAL_ITEMS
                          }
                          onClick={() => handleAnimatedAdd(item.id)}
                          aria-label={`Agregar ${item.title}`}
                          className="h-6 w-6 rounded-md bg-[#E5B23A] disabled:opacity-35 disabled:cursor-not-allowed text-[#06070A] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Totals + Live PagoStore Savings Box */}
              <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
                {totalDiamonds > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-400">
                      Total Diamantes
                    </span>
                    <span className="font-display font-extrabold text-[#38BDF8] tabular-nums">
                      {formatNumber(totalDiamonds)} 💎
                    </span>
                  </div>
                )}

                {totalSavingsPen > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-400">
                      En PagoStore pagarías
                    </span>
                    <span className="font-bold text-slate-500 line-through tabular-nums">
                      {formatSoles(totalPagoStorePen)}
                    </span>
                  </div>
                )}

                <div className="flex items-baseline justify-between pt-1">
                  <span className="font-display text-xs font-black uppercase tracking-wider text-slate-300">
                    TOTAL A PAGAR
                  </span>
                  <span
                    key={`total-${lastAddedTick}`}
                    className="animate-cart-pop font-display text-3xl font-black text-white tabular-nums"
                  >
                    {formatSoles(totalPen)}
                  </span>
                </div>

                {totalSavingsPen > 0 && (
                  <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/35 px-3.5 py-2.5 flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-300">
                      Tu ahorro vs PagoStore
                    </span>
                    <span className="font-display text-sm font-black text-emerald-400 tabular-nums">
                      -{formatSoles(totalSavingsPen)}
                    </span>
                  </div>
                )}
              </div>

              {/* Animated Primary Buy CTA */}
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleBuyCtaClick}
                  className={`btn-buy-primary w-full py-3.5 px-4 rounded-xl font-display text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer ${
                    ctaPulse ? "animate-buy-pulse" : ""
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {totalCount > 0
                    ? "Consultar ID y Comprar"
                    : "Consultar por WhatsApp"}
                </button>
                <p className="text-[11px] font-medium text-center text-slate-400 leading-snug">
                  Previa consulta de <strong className="text-white">ID</strong> al{" "}
                  <strong className="text-white">{WHATSAPP_DISPLAY}</strong> para
                  verificar y confirmar.
                </p>
              </div>

              <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
                <p className="font-display text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                  MÉTODOS DE PAGO (SOLES)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS_ONLY.map((pm) => (
                    <div
                      key={pm.name}
                      className="rounded-lg bg-[#06070A] border border-white/[0.08] px-3 py-2.5"
                    >
                      <p className="font-display text-xs font-black text-white flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#E5B23A]" />
                        {pm.name}
                      </p>
                      <p className="text-[10px] font-medium text-slate-500 mt-0.5 leading-snug">
                        {pm.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                {[
                  { icon: ShieldCheck, label: "Seguro" },
                  { icon: Zap, label: "1-2 min" },
                  { icon: CheckCircle2, label: "Verificado" },
                ].map((t) => (
                  <div
                    key={t.label}
                    className="rounded-lg bg-[#06070A] border border-white/[0.06] py-2 px-1 flex flex-col items-center gap-1"
                  >
                    <t.icon className="w-3.5 h-3.5 text-[#E5B23A]" />
                    <span className="text-[10px] font-bold text-slate-300">
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* ROW 3: OFFICIAL PAGOSTORE GARENA VS KACHERITO GAMMER COMPARISON TABLE */}
        <div className="rounded-2xl bg-[#0D1017] border border-white/[0.09] overflow-hidden shadow-xl">
          <div className="px-5 sm:px-6 py-5 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111520]">
            <div>
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-black uppercase tracking-wider text-emerald-400">
                <TrendingDown className="w-4 h-4" /> Comparativa Oficial Perú (S/)
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight text-white mt-0.5">
                Kacherito Gammer vs. PagoStore Garena
              </h3>
            </div>
            <p className="text-xs font-medium text-slate-400 max-w-md">
              Precios públicos verificados en{" "}
              <span className="text-slate-200 font-bold">
                pagostore.garena.com
              </span>{" "}
              (Perú). La promo de 1ra Recarga se confirma previa consulta de ID.
            </p>
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.07] bg-[#090B10] font-display text-[11px] font-black uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-6">Paquete de Diamantes</th>
                  <th className="py-3.5 px-4 text-right">PagoStore Oficial</th>
                  <th className="py-3.5 px-4 text-right">Kacherito Normal</th>
                  <th className="py-3.5 px-4 text-right">Ahorro Normal</th>
                  <th className="py-3.5 px-4 text-right text-[#E5B23A]">
                    1ra Recarga (Previa ID)
                  </th>
                  <th className="py-3.5 px-6 text-right text-emerald-400">
                    Ahorro 1ra Recarga
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {PAGOSTORE_COMPARISON_ROWS.map((row) => {
                  const saveReg = row.pagostore - row.regular;
                  const saveFirst = row.pagostore - row.primera;
                  return (
                    <tr
                      key={row.diamonds}
                      className="hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="py-3.5 px-6 font-display font-extrabold text-white">
                        {row.diamonds}
                      </td>
                      <td className="py-3.5 px-4 text-right font-semibold text-slate-500 line-through tabular-nums">
                        {formatSoles(row.pagostore)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-display font-extrabold text-white tabular-nums">
                        {formatSoles(row.regular)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-emerald-400 tabular-nums">
                        -{formatSoles(saveReg)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-display font-black text-[#E5B23A] tabular-nums">
                        {formatSoles(row.primera)}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <span className="inline-flex items-center rounded-md bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-1 font-display text-xs font-black text-emerald-400 tabular-nums">
                          AHORRAS {formatSoles(saveFirst)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Comparison Cards (zero horizontal overflow) */}
          <div className="md:hidden divide-y divide-white/[0.07]">
            {PAGOSTORE_COMPARISON_ROWS.map((row) => {
              const saveFirst = row.pagostore - row.primera;
              return (
                <div key={row.diamonds} className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-black text-white">
                      {row.diamonds}
                    </span>
                    <span className="rounded-md bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 font-display text-[10px] font-black text-emerald-400">
                      AHORRAS {formatSoles(saveFirst)}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-lg bg-[#06070A] p-2">
                      <p className="text-[10px] text-slate-500">PagoStore</p>
                      <p className="font-bold text-slate-400 line-through tabular-nums">
                        {formatSoles(row.pagostore)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#06070A] p-2">
                      <p className="text-[10px] text-slate-400">Normal</p>
                      <p className="font-display font-extrabold text-white tabular-nums">
                        {formatSoles(row.regular)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#E5B23A]/10 border border-[#E5B23A]/35 p-2">
                      <p className="text-[10px] text-[#E5B23A] font-bold">
                        1ra Recarga
                      </p>
                      <p className="font-display font-black text-white tabular-nums">
                        {formatSoles(row.primera)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* STICKY MOBILE CART BAR — Docks cleanly right above the fixed 64px bottom navigation bar */}
      {totalCount > 0 && (
        <div className="lg:hidden fixed bottom-16 inset-x-0 z-40 bg-[#0D1017]/98 backdrop-blur-xl border-t border-[#E5B23A]/55 px-4 py-2.5 shadow-[0_-10px_28px_rgba(0,0,0,0.75)]">
          <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 truncate">
                {totalCount}/{MAX_CART_TOTAL_ITEMS} ítems
                {totalSavingsPen > 0 && (
                  <span className="text-emerald-400 font-extrabold">
                    {" "}
                    · Ahorras {formatSoles(totalSavingsPen)}
                  </span>
                )}
              </p>
              <p className="font-display text-lg font-black text-white leading-tight tabular-nums">
                {formatSoles(totalPen)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleBuyCtaClick}
              className="btn-buy-primary rounded-lg px-4 py-2.5 font-display text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir ahora
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
