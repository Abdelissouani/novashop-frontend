// Types TypeScript qui reflètent exactement les DTO renvoyés par le backend Spring.

export type Category = "ELECTRONICS" | "COMPUTERS" | "HOME" | "SPORTS" | "BOOKS" | "FASHION";
export type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  category: Category;
  categoryLabel: string;
  price: number;
  stock: number;
}

export interface CategoryOption {
  code: Category;
  label: string;
}

export interface Promotion {
  code: string;
  description: string;
  type: "PERCENTAGE" | "FIXED_AMOUNT";
  discountValue: number;
  minimumAmount: number;
}

/** Une ligne du panier, gardée dans le navigateur (localStorage). */
export interface CartItem {
  productId: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
  quantity: number;
}

export interface Quote {
  subtotal: number;
  discount: number;
  total: number;
  promoCode: string | null;
}

export interface OrderLine {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  reference: string;
  status: OrderStatus;
  nextStatuses: OrderStatus[];
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  total: number;
  promoCode: string | null;
  createdAt: string;
}

export interface OrderSummary {
  reference: string;
  status: OrderStatus;
  nextStatuses: OrderStatus[];
  customerName: string;
  total: number;
  createdAt: string;
}

export interface NewOrder {
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  items: { productId: number; quantity: number }[];
  promoCode: string | null;
}

/** Format d'erreur du backend (Problem Details, RFC 9457). */
export interface ProblemDetail {
  status: number;
  detail?: string;
  errors?: Record<string, string>;
}
