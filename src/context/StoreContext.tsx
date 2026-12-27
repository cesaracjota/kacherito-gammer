"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  CatalogMode,
  CustomerReview,
  MAX_CART_TOTAL_ITEMS,
  PurchaseRecord,
  getMaxQtyForItem,
} from "@/data/storeData";

const PURCHASES_KEY = "kacherito_purchases_v1";
const REVIEWS_KEY = "kacherito_reviews_v1";

interface StoreContextValue {
  mode: CatalogMode;
  setMode: (mode: CatalogMode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  cart: Record<string, number>;
  addItem: (id: string) => { added: boolean; reason?: string };
  removeItem: (id: string) => void;
  clearCart: () => void;
  lastAddedTick: number;
  limitNotice: string | null;
  quoteModalOpen: boolean;
  openQuoteModal: () => void;
  closeQuoteModal: () => void;
  purchases: PurchaseRecord[];
  recordPurchase: (record: Omit<PurchaseRecord, "id" | "createdAt">) => void;
  clearPurchases: () => void;
  reviews: CustomerReview[];
  addReview: (review: Omit<CustomerReview, "id" | "createdAt">) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<CatalogMode>("regular");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [lastAddedTick, setLastAddedTick] = useState(0);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedPurchases = localStorage.getItem(PURCHASES_KEY);
      if (savedPurchases) {
        const parsed = JSON.parse(savedPurchases);
        if (Array.isArray(parsed)) setPurchases(parsed);
      }
      const savedReviews = localStorage.getItem(REVIEWS_KEY);
      if (savedReviews) {
        const parsed = JSON.parse(savedReviews);
        if (Array.isArray(parsed)) setReviews(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
    } catch {
      // Ignore storage errors
    }
  }, [purchases, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }, [reviews, hydrated]);

  const showLimitMessage = (msg: string) => {
    setLimitNotice(msg);
    setTimeout(() => {
      setLimitNotice((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const addItem = (id: string): { added: boolean; reason?: string } => {
    const currentItemQty = cart[id] ?? 0;
    const maxForItem = getMaxQtyForItem(id);
    const totalItems = Object.values(cart).reduce((acc, q) => acc + q, 0);

    if (currentItemQty >= maxForItem) {
      const reason =
        maxForItem === 5
          ? "Máximo 5 unidades en paquetes de 6,160 diamantes."
          : `Máximo ${maxForItem} unidades por paquete.`;
      showLimitMessage(reason);
      return { added: false, reason };
    }

    if (totalItems >= MAX_CART_TOTAL_ITEMS) {
      const reason = `Máximo ${MAX_CART_TOTAL_ITEMS} ítems en total por pedido.`;
      showLimitMessage(reason);
      return { added: false, reason };
    }

    setCart((prev) => {
      const curr = prev[id] ?? 0;
      const tot = Object.values(prev).reduce((a, b) => a + b, 0);
      if (curr >= maxForItem || tot >= MAX_CART_TOTAL_ITEMS) return prev;
      return { ...prev, [id]: curr + 1 };
    });
    setLimitNotice(null);
    setLastAddedTick((t) => t + 1);
    return { added: true };
  };

  const removeItem = (id: string) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
    setLimitNotice(null);
  };

  const clearCart = () => {
    setCart({});
    setLimitNotice(null);
  };
  const openQuoteModal = () => setQuoteModalOpen(true);
  const closeQuoteModal = () => setQuoteModalOpen(false);

  const recordPurchase = (
    record: Omit<PurchaseRecord, "id" | "createdAt">
  ) => {
    const next: PurchaseRecord = {
      ...record,
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    setPurchases((prev) => [next, ...prev]);
  };

  const clearPurchases = () => setPurchases([]);

  const addReview = (review: Omit<CustomerReview, "id" | "createdAt">) => {
    const next: CustomerReview = {
      ...review,
      id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    setReviews((prev) => [next, ...prev]);
  };

  return (
    <StoreContext.Provider
      value={{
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
        quoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        purchases,
        recordPurchase,
        clearPurchases,
        reviews,
        addReview,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
