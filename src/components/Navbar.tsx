"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { WHATSAPP_DISPLAY } from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { BrandLogoK } from "./BrandLogoK";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    searchQuery,
    setSearchQuery,
    cart,
    lastAddedTick,
    openQuoteModal,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalCount = Object.values(cart).reduce((acc, q) => acc + q, 0);

  const navItems = [
    { href: "/", label: "Catálogo" },
    { href: "/evolutivas", label: "Evolutivas" },
    { href: "/ranking", label: "Top Recargadores" },
    { href: "/ayuda", label: "Reseñas y Ayuda" },
  ];

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pathname !== "/") {
      router.push("/");
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#06070A]/96 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6">
        {/* Left: Bold K Monogram + Heavy Esports Wordmark */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <BrandLogoK className="w-9 h-9 rounded-lg border-white/15 group-hover:border-[#FF2A4B] transition-colors" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] sm:text-[17px] font-black uppercase tracking-tight text-white whitespace-nowrap">
              KACHERITO <span className="text-[#FF2A4B]">GAMMER</span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-slate-500 mt-0.5 whitespace-nowrap">
              Free Fire · Perú
            </span>
          </div>
        </Link>

        {/* Center: Clean Architectural Text Navigation with Crisp Crimson Active Underline */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center h-full gap-1"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative h-full inline-flex items-center px-4 text-[13px] font-bold tracking-wide transition-colors whitespace-nowrap ${
                  active ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-[3px] bg-[#FF2A4B] rounded-t-sm" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Clean Search + Animated Cart Badge + Punchy Buy/WhatsApp Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden xl:flex items-center w-56 bg-[#0D1017] border border-white/[0.09] focus-within:border-[#FF2A4B]/60 rounded-lg px-3 py-2 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-slate-500 shrink-0 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar diamantes..."
              className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Limpiar búsqueda"
                className="text-slate-500 hover:text-white cursor-pointer ml-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {totalCount > 0 && (
            <button
              key={`nav-cart-${lastAddedTick}`}
              type="button"
              onClick={openQuoteModal}
              aria-label="Ver pedido actual"
              className="animate-cart-pop inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-extrabold text-white bg-[#131722] hover:bg-[#1B2030] border border-[#FF2A4B]/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#FF2A4B]" />
              <span className="tabular-nums">{totalCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={openQuoteModal}
            className="btn-buy-primary inline-flex items-center gap-2 px-4 py-2 rounded-lg font-display text-xs font-extrabold uppercase tracking-wider cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
            className="lg:hidden p-2 rounded-lg bg-[#0D1017] border border-white/10 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/[0.08] bg-[#080A0F] px-4 py-4 space-y-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-[#0F131C] border border-white/10 rounded-lg px-3 py-2.5"
          >
            <Search className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar diamantes o pases..."
              className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Borrar búsqueda"
                className="text-slate-500 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          <div className="flex flex-col divide-y divide-white/[0.06] rounded-xl bg-[#0D1017] border border-white/[0.08] overflow-hidden">
            {navItems.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`px-4 py-3 text-sm font-bold flex items-center justify-between transition-colors ${
                    active
                      ? "bg-[#141824] text-[#FF2A4B]"
                      : "text-slate-300 hover:bg-white/[0.03]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#FF2A4B]" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-1 text-[11px] font-medium text-slate-500">
            <span>
              WhatsApp: <strong className="text-slate-200">{WHATSAPP_DISPLAY}</strong>
            </span>
            <span>Yape · BCP · Soles (S/)</span>
          </div>
        </div>
      )}
    </header>
  );
}
