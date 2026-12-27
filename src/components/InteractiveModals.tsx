"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  ShieldAlert,
  Trophy,
  User,
  X,
} from "lucide-react";
import {
  CATALOG_ITEMS,
  PAYMENT_METHODS_ONLY,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatNumber,
  formatSoles,
} from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { BrandLogoK } from "./BrandLogoK";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  cart: Record<string, number>;
}

export function QuotePreviewModal({ open, onClose, cart }: QuoteModalProps) {
  const { recordPurchase, clearCart } = useStore();
  const [copied, setCopied] = useState(false);
  const [selectedPay, setSelectedPay] = useState<"Yape" | "BCP">("Yape");
  const [buyerNickname, setBuyerNickname] = useState("");
  const [registeredNotice, setRegisteredNotice] = useState(false);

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
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/85 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl bg-[#0D1017] border border-white/12 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-5 py-4 bg-[#121622] border-b border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <BrandLogoK className="w-8 h-8 rounded-lg" />
            <div>
              <h3 className="font-display text-sm font-black uppercase tracking-wide text-white">
                Consultar ID y Comprar
              </h3>
              <p className="text-[11px] font-medium text-slate-400">
                WhatsApp Oficial · {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar resumen"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          {entries.length > 0 ? (
            <div className="rounded-xl bg-[#06070A] border border-white/[0.08] p-4 space-y-2.5 text-xs">
              {entries.map(({ item, qty }) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="text-slate-200 font-bold">
                    {qty}× {item.title}
                  </span>
                  <span className="font-display font-extrabold text-white tabular-nums">
                    {formatSoles(item.pricePen * qty)}
                  </span>
                </div>
              ))}
              {totalDiamonds > 0 && (
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.07] text-slate-400">
                  <span>Diamantes totales</span>
                  <span className="font-display font-extrabold text-[#38BDF8] tabular-nums">
                    {formatNumber(totalDiamonds)} 💎
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between pt-2 border-t border-white/[0.07]">
                <span className="font-display font-extrabold text-slate-300 uppercase">
                  Total
                </span>
                <span className="font-display text-2xl font-black text-white tabular-nums">
                  {formatSoles(totalPen)}
                </span>
              </div>
              {totalSavingsPen > 0 && (
                <div className="rounded-lg bg-emerald-500/12 border border-emerald-500/35 px-3 py-1.5 flex items-center justify-between text-emerald-400 font-bold">
                  <span>Ahorro vs PagoStore</span>
                  <span className="font-display font-black tabular-nums">
                    -{formatSoles(totalSavingsPen)}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-[#06070A] border border-white/[0.08] p-3.5 text-xs text-slate-300 leading-relaxed">
              Escríbenos directo al WhatsApp{" "}
              <strong className="text-white">{WHATSAPP_DISPLAY}</strong> con tu
              ID de Free Fire para consultar disponibilidad y confirmar tu
              recarga.
            </div>
          )}

          {/* Optional Nickname for Real Ranking */}
          {entries.length > 0 && (
            <div className="space-y-1.5">
              <label
                htmlFor="buyer-nickname"
                className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300"
              >
                <User className="w-3.5 h-3.5 text-[#FF2A4B]" />
                Tu apodo (para sumar al Ranking real)
              </label>
              <input
                id="buyer-nickname"
                type="text"
                value={buyerNickname}
                onChange={(e) => setBuyerNickname(e.target.value)}
                placeholder="Ej. ElCrack_PE"
                maxLength={28}
                className="w-full rounded-lg bg-[#06070A] border border-white/12 focus:border-[#FF2A4B] px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-none"
              />
            </div>
          )}

          {/* Choose Payment Method: Yape or BCP */}
          <div className="space-y-2">
            <p className="font-display text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
              Método de pago
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {PAYMENT_METHODS_ONLY.map((pm) => {
                const active = selectedPay === pm.name;
                return (
                  <button
                    key={pm.name}
                    type="button"
                    onClick={() => setSelectedPay(pm.name)}
                    className={`rounded-xl px-3.5 py-2.5 text-left border transition-all active:scale-[0.98] cursor-pointer ${
                      active
                        ? "bg-[#FF2A4B]/12 border-[#FF2A4B] text-white"
                        : "bg-[#06070A] border-white/[0.08] text-slate-300 hover:border-white/20"
                    }`}
                  >
                    <p className="font-display text-xs font-black flex items-center justify-between">
                      <span>{pm.name}</span>
                      {active && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF2A4B]" />
                      )}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {pm.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#FF2A4B]/10 border border-[#FF2A4B]/35 p-3 flex items-start gap-2.5 text-xs text-slate-200 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-[#FF2A4B] shrink-0 mt-0.5" />
            <span>
              <strong>Previa consulta de ID:</strong> Envíanos tu ID de Free Fire
              al abrir WhatsApp para verificar tu apodo (y confirmar elegibilidad
              en promo de 1ra Recarga) antes de pagar por{" "}
              <strong>{selectedPay}</strong>.
            </span>
          </div>

          <div className="rounded-xl bg-[#06070A] border border-white/[0.08] p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-[10px] font-black uppercase tracking-wider text-slate-500">
                Mensaje de WhatsApp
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
            <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed">
              {messageText}
            </pre>
          </div>

          {registeredNotice && (
            <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/35 p-3 flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Trophy className="w-4 h-4 shrink-0" />
              ¡Pedido registrado en el Ranking! Abriendo WhatsApp...
            </div>
          )}

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 rounded-xl text-xs font-bold text-slate-300 bg-[#151926] hover:bg-[#1E2436] cursor-pointer"
            >
              Volver
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleConfirmAndOpenWhatsApp}
              className="btn-buy-primary w-2/3 py-3 px-4 rounded-xl font-display text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Abrir WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FloatingWidgetsProps {
  onOpenSupport: () => void;
  hasCartItems: boolean;
}

export function FloatingWidgets({
  onOpenSupport,
  hasCartItems,
}: FloatingWidgetsProps) {
  return (
    <button
      type="button"
      onClick={onOpenSupport}
      className={`fixed right-4 sm:right-5 z-40 inline-flex items-center gap-2 rounded-xl bg-[#111520] hover:bg-[#181D2C] active:scale-95 border border-[#FF2A4B]/55 text-white px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider shadow-2xl transition-all cursor-pointer ${
        hasCartItems ? "bottom-20 lg:bottom-5" : "bottom-5"
      }`}
    >
      <MessageCircle className="w-4 h-4 text-[#FF2A4B]" />
      <span>WhatsApp</span>
    </button>
  );
}
