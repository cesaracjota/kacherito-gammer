"use client";

import React, { useState } from "react";
import {
  BellRing,
  CheckCircle2,
  Copy,
  ExternalLink,
  Gift,
  QrCode,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import { WHATSAPP_GROUP_URL } from "@/data/storeData";

export function WhatsAppGroupBanner() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(WHATSAPP_GROUP_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const perks = [
    {
      icon: Zap,
      title: "Cupos de 1ra Recarga",
      desc: "Avisamos primero cuando hay stock activo de 6,160 💎 a S/ 105.",
    },
    {
      icon: Gift,
      title: "Sorteos y Premios",
      desc: "Dinámicas semanales de diamantes y Pases Booyah solo para miembros.",
    },
    {
      icon: BellRing,
      title: "Alertas de Ruleta Mágica",
      desc: "Entérate al minuto de armas Evolutivas y eventos de recarga Garena.",
    },
    {
      icon: ShieldCheck,
      title: "Referencias Reales",
      desc: "Mira comprobantes y entregas reales de nuestra comunidad en vivo.",
    },
  ];

  return (
    <section className="pb-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#0D1017] border border-white/[0.09] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
          {/* Subtle architectural top accent bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-[#FF2A4B] via-emerald-500 to-[#FF2A4B]" />

          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content & Group Perks */}
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 font-display text-[11px] font-black uppercase tracking-wider text-emerald-400">
                  <Users className="w-3.5 h-3.5" />
                  Comunidad Oficial WhatsApp
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Acceso libre y gratuito
                </span>
              </div>

              <div className="space-y-2.5">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-black uppercase tracking-tight leading-[1.08] text-white">
                  Únete al Grupo Oficial de{" "}
                  <span className="text-emerald-400">WhatsApp</span> de
                  Kacherito Gammer
                </h2>
                <p className="text-sm sm:text-[15px] font-medium text-slate-300 max-w-2xl leading-relaxed">
                  Escanea el código QR con tu celular o presiona el botón para
                  entrar directo a{" "}
                  <strong className="text-white">
                    Kacherito Gammer · Recargas Diamantes Free Fire
                  </strong>
                  . Recibe ofertas flash, referencias reales y atención rápida
                  por Yape y BCP.
                </p>
              </div>

              {/* 4 Structured Perk Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {perks.map((perk) => (
                  <div
                    key={perk.title}
                    className="rounded-xl bg-[#06070A] border border-white/[0.07] p-3.5 flex items-start gap-3"
                  >
                    <div className="h-9 w-9 rounded-lg bg-[#141824] border border-white/[0.08] flex items-center justify-center text-emerald-400 shrink-0">
                      <perk.icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-xs font-extrabold uppercase text-white">
                        {perk.title}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400 mt-0.5 leading-snug">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.97] text-[#06070A] px-6 py-3.5 font-display text-xs sm:text-sm font-black uppercase tracking-wider shadow-[0_8px_24px_rgba(16,185,129,0.3)] transition-all"
                >
                  <Users className="w-4 h-4" />
                  <span>Unirme al Grupo ahora</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#141824] hover:bg-[#1B2030] active:scale-[0.98] border border-white/10 px-4 py-3.5 text-xs font-bold text-slate-200 transition-all cursor-pointer"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ¡Enlace copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-400" />
                      Copiar enlace del grupo
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Clean Scannable QR Card */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-[270px] rounded-2xl bg-[#06070A] border border-white/[0.1] p-5 flex flex-col items-center text-center space-y-3.5 shadow-2xl">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-display font-extrabold uppercase tracking-wider text-emerald-400">
                  <QrCode className="w-3.5 h-3.5" />
                  Escanea para unirte
                </div>

                {/* Crisp Cropped QR Code inside high-contrast white frame */}
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir grupo oficial de WhatsApp de Kacherito Gammer"
                  className="block rounded-xl bg-white p-2.5 shadow-[0_0_30px_rgba(16,185,129,0.16)] transition-transform hover:scale-[1.03]"
                >
                  <img
                    src="/images/whatsapp-group-qr.png"
                    alt="Código QR del Grupo de WhatsApp Kacherito Gammer"
                    className="w-48 h-48 object-contain"
                  />
                </a>

                <div className="space-y-1">
                  <p className="font-display text-xs font-black uppercase text-white">
                    Kacherito Gammer · Grupo FF
                  </p>
                  <p className="text-[11px] font-medium text-slate-400 leading-snug">
                    Apunta con la cámara de WhatsApp o toca el QR desde tu
                    celular.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
