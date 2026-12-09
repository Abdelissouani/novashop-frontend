import type {
  CategoryOption, NewOrder, Order, OrderStatus, OrderSummary, PageResponse, ProblemDetail, Product, Promotion, Quote,
} from "./types";

/** Erreur renvoyée par l'API : message lisible + erreurs par champ (formulaire). */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Toutes les requêtes passent par /api/... : Next.js les relaie vers le backend (voir next.config.ts).
 */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!response.ok) {
    const problem = (await response.json().catch(() => null)) as ProblemDetail | null;
    throw new ApiError(response.status, problem?.detail ?? `Erreur ${response.status}`, problem?.errors ?? {});
  }
  return (await response.json()) as T;
}

export interface ProductQuery {
  search: string;
  category: string;
  sort: string;
  page: number;
}

export const api = {
  searchProducts: ({ search, category, sort, page }: ProductQuery) => {
    const params = new URLSearchParams({ sort, page: String(page), size: "12" });
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    return request<PageResponse<Product>>(`/products?${params.toString()}`);
  },
  categories: () => request<CategoryOption[]>("/products/categories"),
  promotions: () => request<Promotion[]>("/promotions"),

  quote: (items: NewOrder["items"], promoCode: string | null) =>
    request<Quote>("/orders/quote", { method: "POST", body: JSON.stringify({ items, promoCode }) }),
  placeOrder: (order: NewOrder) => request<Order>("/orders", { method: "POST", body: JSON.stringify(order) }),
  orders: (page: number) => request<PageResponse<OrderSummary>>(`/orders?page=${page}`),
  order: (reference: string) => request<Order>(`/orders/${encodeURIComponent(reference)}`),
  changeStatus: (reference: string, status: OrderStatus) =>
    request<Order>(`/orders/${encodeURIComponent(reference)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
