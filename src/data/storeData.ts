export const WHATSAPP_NUMBER = "51904137442";
export const WHATSAPP_DISPLAY = "+51 904 137 442";
export const WHATSAPP_GROUP_URL =
  "https://chat.whatsapp.com/C0465RkuHeFHSi8AOWeMRZ?s=qt&p=a&iam=2";

export const MAX_CART_TOTAL_ITEMS = 10;
export const MAX_QTY_PER_ITEM = 10;
export const MAX_QTY_HIGH_TIER = 5; // Paquetes de 6,160 diamantes

export function getMaxQtyForItem(itemId: string): number {
  const item = CATALOG_ITEMS.find((c) => c.id === itemId);
  if (item && (item.totalAmount ?? 0) >= 6000) {
    return MAX_QTY_HIGH_TIER;
  }
  return MAX_QTY_PER_ITEM;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PAYMENT_METHODS_ONLY = [
  { name: "Yape", detail: "Transferencia rápida por QR o número" },
  { name: "BCP", detail: "Depósito o transferencia directa BCP" },
] as const;

export function formatNumber(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function formatSoles(amount: number): string {
  return `S/ ${amount.toFixed(2)}`;
}

export type CatalogMode = "regular" | "primera" | "evolutivas" | "nivel";

export interface CatalogItem {
  id: string;
  mode: CatalogMode;
  section: "diamantes" | "pase-tarjetas" | "evolutivas" | "nivel";
  totalAmount?: number;
  title: string;
  unitLabel: string;
  baseDiamonds?: number;
  bonusDiamonds?: number;
  subtitle?: string;
  pricePen: number;
  /** Official Garena PagoStore Perú reference price (PEN) */
  pagostorePen?: number;
  badgeText?: string;
  featuredWide?: boolean;
  stockSur?: string;
  stockUs?: string;
  requiresFirstRechargeCheck?: boolean;
  imageType: "cluster" | "vault" | "evo" | "booyah";
}

/**
 * Official public PagoStore Garena Perú prices (pagostore.garena.com):
 * 100+10 = S/ 3.90 | 310+31 = S/ 11.50 | 520+52 = S/ 19.50
 * 1060+106 = S/ 38.50 | 2180+218 = S/ 75.90 | 5600+560 = S/ 193.00
 * Tarjeta PB (Pase Booyah) = S/ 11.50 | Semanal = S/ 8.50 | Mensual = S/ 48.50
 */
export const CATALOG_ITEMS: CatalogItem[] = [
  // REGULAR — DIAMANTES (hasta 6,160)
  {
    id: "dia-110",
    mode: "regular",
    section: "diamantes",
    totalAmount: 110,
    title: "110 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 100,
    bonusDiamonds: 10,
    pricePen: 3.5,
    pagostorePen: 3.9,
    imageType: "cluster",
  },
  {
    id: "dia-341",
    mode: "regular",
    section: "diamantes",
    totalAmount: 341,
    title: "341 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 310,
    bonusDiamonds: 31,
    pricePen: 9.5,
    pagostorePen: 11.5,
    imageType: "cluster",
  },
  {
    id: "dia-572",
    mode: "regular",
    section: "diamantes",
    totalAmount: 572,
    title: "572 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 520,
    bonusDiamonds: 52,
    pricePen: 15.9,
    pagostorePen: 19.5,
    badgeText: "POPULAR",
    imageType: "cluster",
  },
  {
    id: "dia-1166",
    mode: "regular",
    section: "diamantes",
    totalAmount: 1166,
    title: "1,166 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 1060,
    bonusDiamonds: 106,
    pricePen: 27.5,
    pagostorePen: 38.5,
    imageType: "vault",
  },
  {
    id: "dia-2398",
    mode: "regular",
    section: "diamantes",
    totalAmount: 2398,
    title: "2,398 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 2180,
    bonusDiamonds: 218,
    pricePen: 53.5,
    pagostorePen: 75.9,
    badgeText: "MÁS VENDIDO",
    imageType: "vault",
  },
  {
    id: "dia-6160",
    mode: "regular",
    section: "diamantes",
    totalAmount: 6160,
    title: "6,160 Diamantes",
    unitLabel: "Diamantes",
    baseDiamonds: 5600,
    bonusDiamonds: 560,
    pricePen: 128.0,
    pagostorePen: 193.0,
    badgeText: "MAYOR AHORRO",
    imageType: "vault",
  },

  // REGULAR — PASE BOOYAH Y TARJETAS
  {
    id: "pase-booyah",
    mode: "regular",
    section: "pase-tarjetas",
    title: "Pase Booyah",
    unitLabel: "Temporada Activa",
    subtitle: "Desbloquea recompensas exclusivas · Previa verificación de ID",
    pricePen: 5.5,
    pagostorePen: 11.5,
    badgeText: "PREMIUM",
    featuredWide: true,
    stockSur: "4,166",
    stockUs: "7,115",
    imageType: "booyah",
  },
  {
    id: "tarj-semanal-basica",
    mode: "regular",
    section: "pase-tarjetas",
    title: "Tarjeta Semanal Básica",
    unitLabel: "Membresía",
    subtitle: "Diamantes diarios por 7 días",
    pricePen: 2.9,
    imageType: "booyah",
  },
  {
    id: "tarj-semanal",
    mode: "regular",
    section: "pase-tarjetas",
    title: "Tarjeta Semanal",
    unitLabel: "450 💎 Totales",
    subtitle: "100 al instante + 50 diarios",
    pricePen: 7.2,
    pagostorePen: 8.5,
    imageType: "booyah",
  },
  {
    id: "tarj-mensual",
    mode: "regular",
    section: "pase-tarjetas",
    title: "Tarjeta Mensual",
    unitLabel: "2,600 💎 Totales",
    subtitle: "500 al instante + 70 diarios + VIP",
    pricePen: 35.0,
    pagostorePen: 48.5,
    badgeText: "AHORRO TOP",
    imageType: "booyah",
  },

  // 1RA RECARGA (PREVIA CONSULTA DE ID — S/ 3, 8.50, 14, 26, 50, 105)
  {
    id: "first-110",
    mode: "primera",
    section: "diamantes",
    totalAmount: 110,
    title: "110 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 100,
    bonusDiamonds: 10,
    pricePen: 3.0,
    pagostorePen: 3.9,
    requiresFirstRechargeCheck: true,
    imageType: "cluster",
  },
  {
    id: "first-341",
    mode: "primera",
    section: "diamantes",
    totalAmount: 341,
    title: "341 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 310,
    bonusDiamonds: 31,
    pricePen: 8.5,
    pagostorePen: 11.5,
    requiresFirstRechargeCheck: true,
    imageType: "cluster",
  },
  {
    id: "first-572",
    mode: "primera",
    section: "diamantes",
    totalAmount: 572,
    title: "572 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 520,
    bonusDiamonds: 52,
    pricePen: 14.0,
    pagostorePen: 19.5,
    badgeText: "PROMO 1RA",
    requiresFirstRechargeCheck: true,
    imageType: "cluster",
  },
  {
    id: "first-1166",
    mode: "primera",
    section: "diamantes",
    totalAmount: 1166,
    title: "1,166 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 1060,
    bonusDiamonds: 106,
    pricePen: 26.0,
    pagostorePen: 38.5,
    requiresFirstRechargeCheck: true,
    imageType: "vault",
  },
  {
    id: "first-2398",
    mode: "primera",
    section: "diamantes",
    totalAmount: 2398,
    title: "2,398 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 2180,
    bonusDiamonds: 218,
    pricePen: 50.0,
    pagostorePen: 75.9,
    badgeText: "SUPER OFERTA",
    requiresFirstRechargeCheck: true,
    imageType: "vault",
  },
  {
    id: "first-6160",
    mode: "primera",
    section: "diamantes",
    totalAmount: 6160,
    title: "6,160 Diamantes (1ra Recarga)",
    unitLabel: "1ra Recarga",
    baseDiamonds: 5600,
    bonusDiamonds: 560,
    pricePen: 105.0,
    pagostorePen: 193.0,
    badgeText: "PRECIO IMBATIBLE",
    requiresFirstRechargeCheck: true,
    imageType: "vault",
  },

  // COMBOS EVOLUTIVAS
  {
    id: "evo-ruleta",
    mode: "evolutivas",
    section: "evolutivas",
    totalAmount: 1166,
    title: "Combo Ruleta Mágica",
    unitLabel: "Saca a la 1ra",
    baseDiamonds: 1060,
    bonusDiamonds: 106,
    subtitle: "Ideal para girar en Ruleta Mágica y asegurar tu premio mayor",
    pricePen: 27.5,
    pagostorePen: 38.5,
    badgeText: "RULETA",
    imageType: "evo",
  },
  {
    id: "evo-nv4",
    mode: "evolutivas",
    section: "evolutivas",
    totalAmount: 2398,
    title: "Combo Evolutiva Nivel 4",
    unitLabel: "Efecto Impacto",
    baseDiamonds: 2180,
    bonusDiamonds: 218,
    subtitle: "Desbloquea tu arma Evolutiva + tokens de mejora Nivel 4",
    pricePen: 53.5,
    pagostorePen: 75.9,
    badgeText: "MÁS PEDIDO",
    imageType: "evo",
  },
  {
    id: "evo-pro",
    mode: "evolutivas",
    section: "evolutivas",
    totalAmount: 6160,
    title: "Combo Evolutiva PRO",
    unitLabel: "Sube al Máximo",
    baseDiamonds: 5600,
    bonusDiamonds: 560,
    subtitle: "El paquete más rendidor para mejorar tu Evolutiva y emote",
    pricePen: 128.0,
    pagostorePen: 193.0,
    badgeText: "AHORRAS S/ 65",
    imageType: "evo",
  },

  // AUMENTO DE NIVEL
  {
    id: "lvl-6",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 6",
    unitLabel: "Aumento de nivel",
    subtitle: "Recibe 120 💎 al alcanzar nivel 6",
    pricePen: 2.6,
    imageType: "cluster",
  },
  {
    id: "lvl-10",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 10",
    unitLabel: "Aumento de nivel",
    subtitle: "Recibe 200 💎 al alcanzar nivel 10",
    pricePen: 3.5,
    imageType: "cluster",
  },
  {
    id: "lvl-15",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 15",
    unitLabel: "Aumento de nivel",
    subtitle: "Recibe 200 💎 al alcanzar nivel 15",
    pricePen: 4.0,
    imageType: "cluster",
  },
  {
    id: "lvl-20",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 20",
    unitLabel: "Aumento de nivel",
    subtitle: "Recibe 200 💎 al alcanzar nivel 20",
    pricePen: 4.5,
    imageType: "vault",
  },
  {
    id: "lvl-25",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 25",
    unitLabel: "Aumento de nivel",
    subtitle: "Recibe 200 💎 al alcanzar nivel 25",
    pricePen: 4.9,
    imageType: "vault",
  },
  {
    id: "lvl-30",
    mode: "nivel",
    section: "nivel",
    title: "Nivel 30",
    unitLabel: "Aumento de nivel",
    subtitle: "Recompensa final de 350 💎",
    pricePen: 6.5,
    imageType: "vault",
  },
];

export const PAGOSTORE_COMPARISON_ROWS = [
  {
    diamonds: "110 💎 (100 + 10)",
    pagostore: 3.9,
    regular: 3.5,
    primera: 3.0,
  },
  {
    diamonds: "341 💎 (310 + 31)",
    pagostore: 11.5,
    regular: 9.5,
    primera: 8.5,
  },
  {
    diamonds: "572 💎 (520 + 52)",
    pagostore: 19.5,
    regular: 15.9,
    primera: 14.0,
  },
  {
    diamonds: "1,166 💎 (1,060 + 106)",
    pagostore: 38.5,
    regular: 27.5,
    primera: 26.0,
  },
  {
    diamonds: "2,398 💎 (2,180 + 218)",
    pagostore: 75.9,
    regular: 53.5,
    primera: 50.0,
  },
  {
    diamonds: "6,160 💎 (5,600 + 560)",
    pagostore: 193.0,
    regular: 128.0,
    primera: 105.0,
  },
];

export type RankingPeriod = "semanal" | "mensual" | "historico";

export interface PurchaseRecord {
  id: string;
  playerName: string;
  diamondsTotal: number;
  amountPen: number;
  paymentMethod: "Yape" | "BCP";
  itemsSummary: string;
  createdAt: string;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  rating: number;
  packBought: string;
  comment: string;
  createdAt: string;
}

export const FAQ_ITEMS = [
  {
    q: "¿Cómo funciona la consulta previa de ID, sobre todo para 1ra Recarga?",
    a: "Antes de pagar por Yape o BCP, nos envías tu ID de Free Fire al WhatsApp (+51 904 137 442). Verificamos al instante tu apodo y confirmamos si tu cuenta califica para la promo de 1ra Recarga (como los 6,160 diamantes a S/ 105.00).",
  },
  {
    q: "¿Por qué conviene más recargar en Kacherito Gammer que en PagoStore?",
    a: "En PagoStore oficial de Garena 6,160 diamantes cuestan S/ 193.00. En Kacherito Gammer pagas S/ 128.00 en recarga normal (ahorras S/ 65.00) o S/ 105.00 en 1ra Recarga previa consulta de ID (ahorras S/ 88.00).",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos exclusivamente pagos rápidos en soles peruanos mediante Yape y transferencia bancaria BCP.",
  },
  {
    q: "¿Cómo funciona el Ranking de Top Recargadores?",
    a: "El ranking es 100% real y sin cuentas ficticias: se actualiza únicamente con las compras confirmadas en la tienda.",
  },
  {
    q: "¿Necesitan mi contraseña de Free Fire para recargar?",
    a: "¡Nunca! Todas las recargas se realizan únicamente con tu ID de jugador previa verificación por WhatsApp.",
  },
];
