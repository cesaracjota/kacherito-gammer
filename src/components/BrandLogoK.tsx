import React from "react";

interface BrandLogoKProps {
  className?: string;
}

export function BrandLogoK({ className = "w-9 h-9" }: BrandLogoKProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-lg overflow-hidden bg-[#06070A] border border-[#E5B23A]/45 shrink-0 select-none ${className}`}
    >
      <img
        src="/images/logo-k-gold.jpg"
        alt="Logo Kacherito Gammer"
        className="w-full h-full object-cover scale-[1.12]"
      />
    </div>
  );
}
