"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Flame,
  LayoutGrid,
  MessageCircle,
  Search,
  ShoppingBag,
  Star,
  Trophy,
  X,
} from "lucide-react";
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
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const totalCount = Object.values(cart).reduce((acc, q) => acc + q, 0);

  const navItems = [
    { href: "/", label: "Catálogo", mobileLabel: "Catálogo", icon: LayoutGrid },
    {
      href: "/evolutivas",
      label: "Evolutivas",
      mobileLabel: "Evolutivas",
      icon: Flame,
    },
    {
      href: "/ranking",
      label: "Top Recargadores",
      mobileLabel: "Ranking",
      icon: Trophy,
    },
    {
      href: "/ayuda",
      label: "Reseñas y Ayuda",
      mobileLabel: "Reseñas",
      icon: Star,
    },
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
    setMobileSearchOpen(false);
  };

  return (
    <>
      {/* FIXED TOP APPBAR — Never disappears on scroll, never overflows on mobile */}
      <header className="fixed top-0 inset-x-0 z-50 w-full bg-[#06070A]/96 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[68px] flex items-center justify-between gap-4">
          {/* Left: Bold K Monogram + Clean Wordmark */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group min-w-0">
            <BrandLogoK className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border-white/15 group-hover:border-[#E5B23A] transition-colors" />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display text-[15px] sm:text-[17px] font-black uppercase tracking-tight text-white whitespace-nowrap">
                KACHERITO <span className="text-[#E5B23A]">GAMMER</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase text-slate-500 mt-0.5 whitespace-nowrap">
                Free Fire · Perú
              </span>
            </div>
          </Link>

          {/* Center: Desktop Architectural Text Navigation */}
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
                    <span className="absolute inset-x-3 bottom-0 h-[3px] bg-[#E5B23A] rounded-t-sm" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Stable on mobile (cart badge ONLY on desktop lg+, mobile uses bottom bar) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop Search */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden xl:flex items-center w-56 bg-[#0D1017] border border-white/[0.09] focus-within:border-[#E5B23A]/60 rounded-lg px-3 py-2 transition-colors"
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

            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Buscar paquetes"
              className="xl:hidden p-2 rounded-lg bg-[#0D1017] border border-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              {mobileSearchOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </button>

            {/* Desktop-only Cart Badge (prevents mobile topbar crowding!) */}
            {totalCount > 0 && (
              <button
                key={`nav-cart-${lastAddedTick}`}
                type="button"
                onClick={openQuoteModal}
                aria-label="Ver pedido actual"
                className="hidden lg:inline-flex animate-cart-pop items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-extrabold text-white bg-[#131722] hover:bg-[#1B2030] border border-[#E5B23A]/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#E5B23A]" />
                <span className="tabular-nums">{totalCount}</span>
              </button>
            )}

            {/* WhatsApp Direct Button */}
            <button
              type="button"
              onClick={openQuoteModal}
              className="btn-buy-primary inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg font-display text-xs font-extrabold uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Expandable Search Bar for Tablet / Mobile */}
        {mobileSearchOpen && (
          <div className="xl:hidden border-t border-white/[0.08] bg-[#080A0F] px-4 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-xl mx-auto flex items-center bg-[#0F131C] border border-white/10 focus-within:border-[#E5B23A] rounded-lg px-3 py-2"
            >
              <Search className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar diamantes, Pase Booyah, Evolutivas..."
                className="w-full bg-transparent text-xs font-medium text-white placeholder:text-slate-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Borrar búsqueda"
                  className="text-slate-500 hover:text-white p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>
          </div>
        )}
      </header>

      {/* PRO FIXED MOBILE BOTTOM NAVIGATION BAR (< lg) — Always visible, never hidden on scroll */}
      <nav
        aria-label="Navegación móvil inferior"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-[#080A0F]/98 backdrop-blur-xl border-t border-white/[0.1] shadow-[0_-8px_30px_rgba(0,0,0,0.75)]"
      >
        <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? "text-[#E5B23A]" : "text-slate-400 hover:text-white"
                }`}
              >
                {active && (
                  <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#E5B23A] rounded-b-full" />
                )}
                <item.icon className="w-[19px] h-[19px]" />
                <span className="font-display text-[10px] font-extrabold uppercase tracking-wide leading-none">
                  {item.mobileLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
