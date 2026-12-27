import React from "react";

interface DiamondIconProps {
  className?: string;
}

export function DiamondIcon({ className = "w-5 h-5" }: DiamondIconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ffDiaTop" x1="12" y1="8" x2="52" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8F4FF" />
          <stop offset="50%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="ffDiaMid" x1="6" y1="24" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="ffDiaShine" x1="22" y1="10" x2="40" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <polygon points="16,10 48,10 58,25 32,56 6,25" fill="url(#ffDiaMid)" />
      <polygon points="16,10 48,10 58,25 6,25" fill="url(#ffDiaTop)" />
      <polygon points="32,10 44,25 32,56 20,25" fill="url(#ffDiaShine)" />
      <polygon points="16,10 20,25 6,25" fill="#7DD3FC" fillOpacity="0.5" />
      <polygon points="48,10 58,25 44,25" fill="#0369A1" fillOpacity="0.55" />
      <polygon
        points="16,10 48,10 58,25 32,56 6,25"
        stroke="#BAE6FD"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
