"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Crown,
  Medal,
  RotateCcw,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import {
  RankingPeriod,
  formatNumber,
  formatSoles,
} from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { DiamondIcon } from "./DiamondIcon";

interface AggregatedPlayer {
  rank: number;
  playerName: string;
  diamondsTotal: number;
  amountPenTotal: number;
  rechargesCount: number;
  lastMethod: "Yape" | "BCP";
  lastDate: string;
  initials: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "KG";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function TopRechargersRanking() {
  const { purchases, clearPurchases } = useStore();
  const [period, setPeriod] = useState<RankingPeriod>("semanal");

  const periodLabels: { id: RankingPeriod; label: string }[] = [
    { id: "semanal", label: "Últimos 7 días" },
    { id: "mensual", label: "Últimos 30 días" },
    { id: "historico", label: "Histórico" },
  ];

  const filteredPurchases = useMemo(() => {
    const now = Date.now();
    const msWeek = 7 * 24 * 60 * 60 * 1000;
    const msMonth = 30 * 24 * 60 * 60 * 1000;

    return purchases.filter((p) => {
      if (period === "historico") return true;
      const t = new Date(p.createdAt).getTime();
      if (Number.isNaN(t)) return true;
      return period === "semanal" ? now - t <= msWeek : now - t <= msMonth;
    });
  }, [purchases, period]);

  const rankedPlayers = useMemo<AggregatedPlayer[]>(() => {
    const map = new Map<
      string,
      {
        playerName: string;
        diamondsTotal: number;
        amountPenTotal: number;
        rechargesCount: number;
        lastMethod: "Yape" | "BCP";
        lastDate: string;
      }
    >();

    for (const p of filteredPurchases) {
      const key = p.playerName.trim().toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.diamondsTotal += p.diamondsTotal;
        existing.amountPenTotal += p.amountPen;
        existing.rechargesCount += 1;
        if (new Date(p.createdAt) > new Date(existing.lastDate)) {
          existing.lastDate = p.createdAt;
          existing.lastMethod = p.paymentMethod;
        }
      } else {
        map.set(key, {
          playerName: p.playerName.trim(),
          diamondsTotal: p.diamondsTotal,
          amountPenTotal: p.amountPen,
          rechargesCount: 1,
          lastMethod: p.paymentMethod,
          lastDate: p.createdAt,
        });
      }
    }

    return Array.from(map.values())
      .sort(
        (a, b) =>
          b.diamondsTotal - a.diamondsTotal ||
          b.amountPenTotal - a.amountPenTotal
      )
      .map((entry, idx) => ({
        ...entry,
        rank: idx + 1,
        initials: getInitials(entry.playerName),
      }));
  }, [filteredPurchases]);

  const top3 = rankedPlayers.slice(0, 3);
  const rest = rankedPlayers.slice(3);

  return (
    <section className="py-10 sm:py-14 bg-[#06070A]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Period Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <span className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.16em] text-[#E5B23A] mb-2">
              <Trophy className="w-4 h-4" /> Ranking Real · Sin Cuentas
              Ficticias
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Top <span className="text-[#E5B23A]">Recargadores</span>
            </h1>
            <p className="mt-2 text-sm font-medium text-slate-400 max-w-2xl">
              Esta clasificación se genera automáticamente únicamente con las
              compras reales realizadas en Kacherito Gammer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="grid grid-cols-3 sm:inline-flex rounded-xl bg-[#0D1017] p-1 border border-white/[0.08] w-full sm:w-auto">
              {periodLabels.map((tab) => {
                const active = period === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPeriod(tab.id)}
                    className={`px-3.5 py-2 rounded-lg font-display text-xs font-extrabold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-[#E5B23A] text-[#06070A]"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {purchases.length > 0 && (
              <button
                type="button"
                onClick={clearPurchases}
                title="Reiniciar registros de prueba locales"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D1017] hover:bg-[#151926] border border-white/[0.08] px-3 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Limpiar
              </button>
            )}
          </div>
        </div>

        {/* REAL EMPTY STATE */}
        {rankedPlayers.length === 0 ? (
          <div className="rounded-2xl bg-[#0D1017] border border-white/[0.08] p-8 sm:p-14 text-center space-y-5">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-[#141824] border border-white/10 flex items-center justify-center text-[#E5B23A]">
              <Trophy className="w-7 h-7" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h2 className="font-display text-xl sm:text-2xl font-black uppercase text-white">
                Aún no hay compras registradas en este periodo
              </h2>
              <p className="text-sm font-medium text-slate-400 leading-relaxed">
                No mostramos jugadores falsos ni datos inventados. Cuando un
                cliente selecciona sus paquetes y confirma su pedido por
                WhatsApp indicando su apodo, aparece aquí automáticamente.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/"
                className="btn-buy-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 font-display text-xs font-black uppercase tracking-wider"
              >
                <ShoppingBag className="w-4 h-4" />
                Ir al Catálogo y recargar
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div
              className={`grid gap-4 ${
                top3.length === 1
                  ? "grid-cols-1 max-w-md"
                  : top3.length === 2
                  ? "grid-cols-1 md:grid-cols-2 max-w-3xl"
                  : "grid-cols-1 md:grid-cols-3"
              }`}
            >
              {top3.map((player) => {
                const isFirst = player.rank === 1;
                const isSecond = player.rank === 2;

                return (
                  <div
                    key={`${period}-${player.playerName}`}
                    className={`rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${
                      isFirst
                        ? "bg-[#121622] border-[#E5B23A]"
                        : "bg-[#0D1017] border-white/[0.08]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-display text-xs font-black uppercase ${
                          isFirst
                            ? "bg-[#E5B23A] text-[#06070A]"
                            : isSecond
                            ? "bg-slate-200 text-[#06070A]"
                            : "bg-slate-700 text-white"
                        }`}
                      >
                        {isFirst ? (
                          <Crown className="w-3.5 h-3.5" />
                        ) : (
                          <Medal className="w-3.5 h-3.5" />
                        )}
                        TOP #{player.rank}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {player.rechargesCount}{" "}
                        {player.rechargesCount === 1 ? "compra" : "compras"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div
                        className={`h-13 w-13 rounded-xl flex items-center justify-center font-display text-lg font-black shrink-0 border ${
                          isFirst
                            ? "bg-[#E5B23A] text-[#06070A] border-[#F2C552]"
                            : "bg-[#151926] text-white border-white/10"
                        }`}
                      >
                        {player.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-black text-white truncate">
                          {player.playerName}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          Último pago: {player.lastMethod} ·{" "}
                          {formatDateShort(player.lastDate)}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#06070A] border border-white/[0.07] p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Diamantes
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <DiamondIcon className="w-5 h-5" />
                          <span className="font-display text-2xl font-black text-white tabular-nums">
                            {formatNumber(player.diamondsTotal)}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Total
                        </p>
                        <p className="font-display text-lg font-black text-emerald-400 mt-0.5 tabular-nums">
                          {formatSoles(player.amountPenTotal)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {rest.length > 0 && (
              <div className="rounded-2xl bg-[#0D1017] border border-white/[0.08] overflow-hidden">
                <div className="px-5 py-3.5 border-b border-white/[0.07] font-display text-xs font-black uppercase tracking-wider text-slate-400">
                  Posiciones #4 en adelante
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {rest.map((player) => (
                    <div
                      key={`${period}-rest-${player.rank}`}
                      className="px-5 py-3.5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-display text-sm font-black text-slate-400 w-7 tabular-nums">
                          #{player.rank}
                        </span>
                        <div className="h-8 w-8 rounded-lg bg-[#151926] border border-white/10 flex items-center justify-center font-display text-xs font-black text-[#E5B23A] shrink-0">
                          {player.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white truncate">
                            {player.playerName}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {player.rechargesCount}{" "}
                            {player.rechargesCount === 1 ? "compra" : "compras"}{" "}
                            · {formatSoles(player.amountPenTotal)}
                          </p>
                        </div>
                      </div>
                      <div className="inline-flex items-center gap-1.5 font-display text-sm font-black text-white tabular-nums shrink-0">
                        <DiamondIcon className="w-4 h-4" />
                        {formatNumber(player.diamondsTotal)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-[#0D1017] border border-white/[0.08] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-wider text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-[#E5B23A]" />
                  Historial de compras registradas ({filteredPurchases.length})
                </span>
                <Link
                  href="/"
                  className="text-xs font-bold text-[#E5B23A] hover:text-[#F2C552]"
                >
                  + Nueva compra
                </Link>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {filteredPurchases.slice(0, 10).map((ord) => (
                  <div
                    key={ord.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <p className="font-bold text-white">
                        {ord.playerName}{" "}
                        <span className="text-slate-500 font-medium">
                          · {ord.paymentMethod} · {formatDateShort(ord.createdAt)}
                        </span>
                      </p>
                      <p className="text-slate-400 truncate">{ord.itemsSummary}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {ord.diamondsTotal > 0 && (
                        <span className="font-display font-extrabold text-[#38BDF8] tabular-nums">
                          {formatNumber(ord.diamondsTotal)} 💎
                        </span>
                      )}
                      <span className="font-display text-sm font-black text-emerald-400 tabular-nums">
                        {formatSoles(ord.amountPen)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
