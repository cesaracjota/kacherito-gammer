"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShieldAlert,
  ShoppingBag,
  Trash2,
  Trophy,
  User,
  X,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  MAX_CART_TOTAL_ITEMS,
  PAYMENT_METHODS_ONLY,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatNumber,
  formatSoles,
  getMaxQtyForItem,
} from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { BrandLogoK } from "./BrandLogoK";

interface QuoteDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: Record<string, number>;
}

export function QuotePreviewModal({ open, onClose, cart }: QuoteDrawerProps) {
  const { addItem, removeItem, recordPurchase, clearCart, limitNotice } =
    useStore();
  const [copied, setCopied] = useState(false);
  const [selectedPay, setSelectedPay] = useState<"Yape" | "BCP">("Yape");
  const [buyerNickname, setBuyerNickname] = useState("");
  const [registeredNotice, setRegisteredNotice] = useState(false);

  // Lock body scroll and close on Escape key when drawer is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const entries = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = CATALOG_ITEMS.find((c) => c.id === id);
      return item ? { item, qty } : null;
    })
    .filter(
      (e): e is { item: (typeof CATALOG_ITEMS)[number]; qty: number } =>
        e !== null
    );

  const totalCount = entries.reduce((acc, e) => acc + e.qty, 0);
  const totalPen = entries.reduce(
    (acc, e) => acc + e.item.pricePen * e.qty,
    0
  );
  const totalPagoStorePen = entries.reduce(
    (acc, e) => acc + (e.item.pagostorePen ?? e.item.pricePen) * e.qty,
    0
  );
  const totalSavingsPen = Math.max(0, totalPagoStorePen - totalPen);
  const totalDiamonds = entries.reduce(
    (acc, e) => acc + (e.item.totalAmount ?? 0) * e.qty,
    0
  );
  const hasFirstRechargeItem = entries.some(
    (e) => e.item.requiresFirstRechargeCheck
  );

  const cleanPlayerName = buyerNickname.trim();
  const itemsSummaryText = entries
    .map((e) => `${e.qty}x ${e.item.title}`)
    .join(", ");

  const messageText =
    entries.length > 0
      ? `¡Hola Kacherito Gammer! Quiero consultar disponibilidad de mi ID y recargar:\n${entries
          .map(
            (e) =>
              `• ${e.qty}x ${e.item.title} (${formatSoles(e.item.pricePen * e.qty)})`
          )
          .join("\n")}\nTotal a pagar: ${formatSoles(totalPen)}${
          totalSavingsPen > 0
            ? ` (Ahorro vs PagoStore: ${formatSoles(totalSavingsPen)})`
            : ""
        }\nMétodo de pago: ${selectedPay}${
          cleanPlayerName ? `\nJugador: ${cleanPlayerName}` : ""
        }${
          hasFirstRechargeItem
            ? "\n(Consulta previa para promo de 1ra Recarga)"
            : ""
        }\n\nMi ID de Free Fire para verificar y confirmar es: `
      : `¡Hola Kacherito Gammer! Quiero consultar mi ID de Free Fire para recargar por ${selectedPay}.\n\nMi ID de Free Fire para verificar y confirmar es: `;

  const whatsappHref = buildWhatsAppUrl(messageText);

  const handleCopy = () => {
    navigator.clipboard?.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleConfirmAndOpenWhatsApp = () => {
    if (entries.length > 0) {
      recordPurchase({
        playerName: cleanPlayerName || "Jugador Kacherito",
        diamondsTotal: totalDiamonds,
        amountPen: totalPen,
        paymentMethod: selectedPay,
        itemsSummary: itemsSummaryText,
      });
      clearCart();
      setRegisteredNotice(true);
      setTimeout(() => {
        setRegisteredNotice(false);
        setBuyerNickname("");
        onClose();
      }, 900);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="animate-backdrop-in fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
        aria-hidden="true"
      />

      {/* Right Slide-Over Professional Drawer */}
      <aside className="animate-drawer-in relative z-10 w-full max-w-[440px] h-full bg-[#0A0C12] border-l border-white/[0.1] shadow-[-20px_0_60px_rgba(0,0,0,0.85)] flex flex-col">
        {/* 1. STICKY DRAWER HEADER */}
        <div className="px-5 py-4 bg-[#0D1017] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogoK className="w-9 h-9 rounded-lg" />
            <div className="min-w-0">
              <h3
                id="drawer-title"
                className="font-display text-sm sm:text-[15px] font-black uppercase tracking-wide text-white truncate"
              >
                Consultar ID y Comprar
              </h3>
              <p className="text-[11px] font-semibold text-slate-400 truncate">
                WhatsApp Oficial · {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de pedido"
            className="p-2 rounded-lg bg-[#141824] hover:bg-[#1C2132] border border-white/[0.08] text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 2. SCROLLABLE DRAWER CONTENT */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {/* Selected Items Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
                Tu pedido ({totalCount}/{MAX_CART_TOTAL_ITEMS})
              </span>
              {entries.length > 0 && (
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

            {entries.length > 0 ? (
              <div className="space-y-2">
                {entries.map(({ item, qty }) => {
                  const maxForItem = getMaxQtyForItem(item.id);
                  const reached =
                    qty >= maxForItem || totalCount >= MAX_CART_TOTAL_ITEMS;
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#0D1017] border border-white/[0.08] px-3.5 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">
                          {item.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="font-display text-xs font-black text-white tabular-nums">
                            {formatSoles(item.pricePen * qty)}
                          </span>
                          {item.pagostorePen &&
                            item.pagostorePen > item.pricePen && (
                              <span className="text-[10px] font-bold text-emerald-400 tabular-nums">
                                Ahorras{" "}
                                {formatSoles(
                                  (item.pagostorePen - item.pricePen) * qty
                                )}
                              </span>
                            )}
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1 rounded-lg bg-[#06070A] border border-white/10 p-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Restar ${item.title}`}
                          className="h-7 w-7 rounded-md bg-white/[0.07] hover:bg-white/15 text-white flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-display text-xs font-black text-white w-5 text-center tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={reached}
                          onClick={() => addItem(item.id)}
                          aria-label={`Sumar ${item.title}`}
                          className="h-7 w-7 rounded-md bg-[#E5B23A] hover:bg-[#F2C552] disabled:opacity-35 disabled:cursor-not-allowed text-[#06070A] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl bg-[#0D1017] border border-white/[0.08] p-5 text-center space-y-2">
                <div className="mx-auto h-10 w-10 rounded-xl bg-[#141824] border border-white/[0.08] flex items-center justify-center text-[#E5B23A]">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-white">
                  Consulta directa por WhatsApp
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Aún no agregaste paquetes, pero puedes escribirnos al{" "}
                  <strong className="text-white">{WHATSAPP_DISPLAY}</strong>{" "}
                  para consultar tu ID y precios.
                </p>
              </div>
            )}
          </div>

          {/* Payment Method Selector: Yape or BCP */}
          <div className="space-y-2.5">
            <p className="font-display text-[11px] font-black uppercase tracking-[0.14em] text-slate-400">
              1. Elige tu método de pago
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {PAYMENT_METHODS_ONLY.map((pm) => {
                const active = selectedPay === pm.name;
                return (
                  <button
                    key={pm.name}
                    type="button"
                    onClick={() => setSelectedPay(pm.name)}
                    className={`rounded-xl px-3.5 py-3 text-left border transition-all active:scale-[0.98] cursor-pointer ${
                      active
                        ? "bg-[#E5B23A]/12 border-[#E5B23A] text-white"
                        : "bg-[#0D1017] border-white/[0.08] text-slate-300 hover:border-white/20"
                    }`}
                  >
                    <p className="font-display text-xs font-black flex items-center justify-between">
                      <span>{pm.name}</span>
                      {active && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B23A]" />
                      )}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">
                      {pm.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Nickname for Real Ranking */}
          {entries.length > 0 && (
            <div className="space-y-2">
              <label
                htmlFor="buyer-nickname"
                className="flex items-center gap-1.5 font-display text-[11px] font-black uppercase tracking-[0.14em] text-slate-400"
              >
                <User className="w-3.5 h-3.5 text-[#E5B23A]" />
                2. Tu apodo (para el Top Recargadores)
              </label>
              <input
                id="buyer-nickname"
                type="text"
                value={buyerNickname}
                onChange={(e) => setBuyerNickname(e.target.value)}
                placeholder="Ej. ElCrack_AQP (opcional)"
                maxLength={28}
                className="w-full rounded-xl bg-[#0D1017] border border-white/10 focus:border-[#E5B23A] px-3.5 py-3 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-none"
              />
            </div>
          )}

          {/* Mandatory ID Verification Notice */}
          <div className="rounded-xl bg-[#E5B23A]/10 border border-[#E5B23A]/35 p-3.5 flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-[#E5B23A] shrink-0 mt-0.5" />
            <span>
              <strong>Previa consulta de ID:</strong> Envíanos tu ID de Free Fire
              al abrir WhatsApp para verificar tu apodo (y confirmar la promo de
              1ra Recarga) antes de pagar por <strong>{selectedPay}</strong>.
            </span>
          </div>

          {/* Ready WhatsApp Message Preview */}
          <div className="rounded-xl bg-[#0D1017] border border-white/[0.08] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-[10px] font-black uppercase tracking-wider text-slate-400">
                Vista previa del mensaje
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-300 hover:text-white cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ¡Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar
                  </>
                )}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-[11px] text-slate-300 leading-relaxed bg-[#06070A] rounded-lg p-3 border border-white/[0.06]">
              {messageText}
            </pre>
          </div>

          {registeredNotice && (
            <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/35 p-3 flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Trophy className="w-4 h-4 shrink-0" />
              ¡Pedido registrado en el Ranking! Abriendo WhatsApp...
            </div>
          )}
        </div>

        {/* 3. PINNED STICKY DRAWER FOOTER */}
        <div className="px-5 py-4 bg-[#0D1017] border-t border-white/[0.09] space-y-3 shrink-0">
          {entries.length > 0 && (
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="font-display text-[11px] font-black uppercase tracking-wider text-slate-400">
                    Total a pagar
                  </span>
                  {totalDiamonds > 0 && (
                    <span className="ml-2 text-xs font-bold text-[#38BDF8] tabular-nums">
                      {formatNumber(totalDiamonds)} 💎
                    </span>
                  )}
                </div>
                <span className="font-display text-2xl font-black text-white tabular-nums">
                  {formatSoles(totalPen)}
                </span>
              </div>

              {totalSavingsPen > 0 && (
                <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400">
                  <span>En PagoStore pagarías {formatSoles(totalPagoStorePen)}</span>
                  <span className="font-display font-black">
                    AHORRAS {formatSoles(totalSavingsPen)}
                  </span>
                </div>
              )}
            </div>
          )}

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleConfirmAndOpenWhatsApp}
            className="btn-buy-primary w-full py-3.5 px-4 rounded-xl font-display text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Abrir WhatsApp y Enviar Pedido</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </aside>
    </div>
  );
}

interface FloatingWidgetsProps {
  onOpenSupport: () => void;
  hasCartItems: boolean;
}

export function FloatingWidgets({ onOpenSupport }: FloatingWidgetsProps) {
  return (
    <button
      type="button"
      onClick={onOpenSupport}
      className="hidden lg:inline-flex fixed right-5 bottom-5 z-40 items-center gap-2 rounded-xl bg-[#111520] hover:bg-[#181D2C] active:scale-95 border border-[#E5B23A]/55 text-white px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider shadow-2xl transition-all cursor-pointer"
    >
      <MessageCircle className="w-4 h-4 text-[#E5B23A]" />
      <span>WhatsApp</span>
    </button>
  );
}
