"use client";

import React from "react";
import { StoreProvider, useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  FloatingWidgets,
  QuotePreviewModal,
} from "@/components/InteractiveModals";

function ShellContent({ children }: { children: React.ReactNode }) {
  const {
    cart,
    quoteModalOpen,
    openQuoteModal,
    closeQuoteModal,
  } = useStore();

  const hasCartItems = Object.values(cart).some((q) => q > 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 lg:pt-[68px]">{children}</main>
      <Footer />
      <QuotePreviewModal
        open={quoteModalOpen}
        onClose={closeQuoteModal}
        cart={cart}
      />
      <FloatingWidgets
        onOpenSupport={openQuoteModal}
        hasCartItems={hasCartItems}
      />
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <ShellContent>{children}</ShellContent>
    </StoreProvider>
  );
}
