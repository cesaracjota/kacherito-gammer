"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MessageSquarePlus,
  Send,
  Star,
} from "lucide-react";
import { CATALOG_ITEMS, FAQ_ITEMS } from "@/data/storeData";
import { useStore } from "@/context/StoreContext";
import { DiamondIcon } from "./DiamondIcon";

const RATING_LABELS: Record<number, string> = {
  1: "Malo",
  2: "Regular",
  3: "Bueno",
  4: "Muy bueno",
  5: "Excelente",
};

function formatReviewDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-PE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function TrustAndFaqSection() {
  const { reviews, addReview } = useStore();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [packBought, setPackBought] = useState("572 Diamantes");
  const [comment, setComment] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [formError, setFormError] = useState("");

  const activeStars = hoverRating || rating;

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const starCounts = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const r of reviews) {
      counts[r.rating] = (counts[r.rating] ?? 0) + 1;
    }
    return counts;
  }, [reviews]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = authorName.trim();
    const cleanComment = comment.trim();

    if (cleanName.length < 2) {
      setFormError("Ingresa tu nombre o apodo (mínimo 2 caracteres).");
      return;
    }
    if (cleanComment.length < 5) {
      setFormError("Escribe un breve comentario sobre tu experiencia.");
      return;
    }

    setFormError("");
    addReview({
      authorName: cleanName,
      rating,
      packBought,
      comment: cleanComment,
    });

    setAuthorName("");
    setComment("");
    setRating(5);
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3000);
  };

  const packOptions = Array.from(
    new Set(
      CATALOG_ITEMS.filter(
        (i) => i.mode === "regular" || i.mode === "evolutivas"
      ).map((i) => i.title)
    )
  );

  return (
    <div className="space-y-16 py-10 sm:py-14 bg-[#06070A]">
      {/* CALIFICACIONES Y COMENTARIOS CON ESTRELLITAS */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <span className="inline-flex items-center gap-2 font-display text-xs font-black uppercase tracking-[0.16em] text-[#FF2A4B] mb-2">
            <Star className="w-4 h-4 fill-current" /> Calificaciones Reales
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
            Reseñas y <span className="text-[#FF2A4B]">Calificaciones</span>
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-400 max-w-2xl">
            Califica tu experiencia con estrellitas y deja tu comentario real
            sobre tus recargas en Kacherito Gammer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 5 COLS: SCORE BREAKDOWN + FORM */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#0D1017] border border-white/[0.08] p-5 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-4xl font-black text-white tabular-nums">
                    {reviews.length > 0 ? avgRating.toFixed(1) : "—"}
                  </p>
                  <div className="flex items-center gap-0.5 text-amber-400 mt-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-4 h-4 ${
                          n <= Math.round(avgRating)
                            ? "fill-current"
                            : "text-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-slate-400 mt-1">
                    {reviews.length === 0
                      ? "Sé el primero en calificar"
                      : `${reviews.length} ${
                          reviews.length === 1
                            ? "reseña publicada"
                            : "reseñas publicadas"
                        }`}
                  </p>
                </div>

                <div className="flex-1 max-w-[200px] space-y-1.5">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = starCounts[star] ?? 0;
                    const pct =
                      reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                    return (
                      <div
                        key={star}
                        className="flex items-center gap-2 text-[11px]"
                      >
                        <span className="text-slate-400 font-bold w-3 text-right tabular-nums">
                          {star}
                        </span>
                        <Star className="w-3 h-3 text-amber-400 fill-current shrink-0" />
                        <div className="flex-1 h-1.5 rounded-full bg-[#181D2B] overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-slate-500 w-4 text-right tabular-nums">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmitReview}
              className="rounded-2xl bg-[#0D1017] border border-white/[0.08] p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-white/[0.07] pb-3.5">
                <MessageSquarePlus className="w-4 h-4 text-[#FF2A4B]" />
                <h2 className="font-display text-sm font-black uppercase tracking-wider text-white">
                  Deja tu calificación
                </h2>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">
                  Tu puntuación
                </label>
                <div className="flex items-center justify-between rounded-xl bg-[#06070A] border border-white/[0.08] px-4 py-3">
                  <div
                    className="flex items-center gap-1.5"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Calificar con ${star} ${
                          star === 1 ? "estrella" : "estrellas"
                        }`}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => setRating(star)}
                        className="p-0.5 transition-transform hover:scale-115 active:scale-95 cursor-pointer"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= activeStars
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-700"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="font-display text-xs font-extrabold text-amber-400">
                    {RATING_LABELS[activeStars]} ({activeStars}/5)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="review-author"
                    className="block text-xs font-bold text-slate-300"
                  >
                    Tu nombre o apodo
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => {
                      setAuthorName(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Ej. Carlos_FF"
                    maxLength={32}
                    className="w-full rounded-lg bg-[#06070A] border border-white/10 focus:border-[#FF2A4B] px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-pack"
                    className="block text-xs font-bold text-slate-300"
                  >
                    Paquete recargado
                  </label>
                  <select
                    id="review-pack"
                    value={packBought}
                    onChange={(e) => setPackBought(e.target.value)}
                    className="w-full rounded-lg bg-[#06070A] border border-white/10 focus:border-[#FF2A4B] px-3 py-2.5 text-xs font-medium text-white focus:outline-none cursor-pointer"
                  >
                    {packOptions.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#0D1017] text-white"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="review-comment"
                  className="block text-xs font-bold text-slate-300"
                >
                  Tu comentario
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => {
                    setComment(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="Cuéntanos qué tal te fue con tu recarga por Yape o BCP..."
                  maxLength={280}
                  className="w-full rounded-lg bg-[#06070A] border border-white/10 focus:border-[#FF2A4B] px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-slate-600 focus:outline-none resize-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-bold text-[#FF2A4B]">{formError}</p>
              )}

              {submittedNotice && (
                <p className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  ¡Gracias! Tu calificación ya se publicó.
                </p>
              )}

              <button
                type="submit"
                className="btn-buy-primary w-full py-3 px-4 rounded-xl font-display text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Publicar calificación
              </button>
            </form>
          </div>

          {/* RIGHT 7 COLS: REAL REVIEWS */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.length === 0 ? (
              <div className="rounded-2xl bg-[#0D1017] border border-white/[0.08] p-8 sm:p-12 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-xl bg-[#141824] border border-white/10 flex items-center justify-center text-amber-400">
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-black uppercase text-white">
                  Aún no hay comentarios publicados
                </h3>
                <p className="text-xs sm:text-sm font-medium text-slate-400 max-w-md mx-auto leading-relaxed">
                  No mostramos reseñas falsas. Usa el formulario de la izquierda
                  para calificar con estrellitas y publicar el primer comentario
                  real.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-2xl bg-[#0D1017] border border-white/[0.08] p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="h-9 w-9 rounded-lg bg-[#151926] border border-white/10 flex items-center justify-center font-display text-xs font-black text-[#FF2A4B] shrink-0">
                            {rev.authorName.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-white truncate">
                              {rev.authorName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {formatReviewDate(rev.createdAt)}
                            </p>
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-0.5 text-amber-400 shrink-0"
                          aria-label={`${rev.rating} de 5 estrellas`}
                        >
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              className={`w-3.5 h-3.5 ${
                                n <= rev.rating
                                  ? "fill-current"
                                  : "text-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#141824] border border-white/[0.08] px-2.5 py-1 text-[11px] font-bold text-slate-200">
                        <DiamondIcon className="w-3.5 h-3.5" />
                        {rev.packBought}
                      </span>

                      <p className="text-xs sm:text-sm font-medium text-slate-300 leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.07] flex items-center gap-1.5 text-[11px] font-bold text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Reseña publicada · {rev.rating}.0 ★
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 font-display text-xs font-black uppercase tracking-[0.16em] text-[#FF2A4B] mb-2">
            <HelpCircle className="w-4 h-4" /> Preguntas Frecuentes
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            Resolvemos tus dudas
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? "bg-[#121622] border-[#FF2A4B]/50"
                    : "bg-[#0D1017] border-white/[0.08] hover:border-white/15"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#FF2A4B] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm font-medium text-slate-300 leading-relaxed border-t border-white/[0.07] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
