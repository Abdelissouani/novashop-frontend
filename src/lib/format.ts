import type { Category, OrderStatus } from "./types";

const currency = new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" });
const dateTime = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

export const formatPrice = (value: number) => currency.format(value);
export const formatDateTime = (iso: string) => dateTime.format(new Date(iso));

export const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

export const STATUS_ACTIONS: Record<OrderStatus, string> = {
  PENDING: "Remettre en attente",
  CONFIRMED: "Confirmer",
  SHIPPED: "Expédier",
  DELIVERED: "Marquer livrée",
  CANCELLED: "Annuler",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  ELECTRONICS: "🎧",
  COMPUTERS: "💻",
  HOME: "🏠",
  SPORTS: "🏋️",
  BOOKS: "📚",
  FASHION: "👜",
};
