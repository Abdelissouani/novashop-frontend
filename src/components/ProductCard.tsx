"use client";

import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { ProductVisual } from "./ProductVisual";

function StockLabel({ stock }: { stock: number }) {
  if (stock === 0) return <span className="stock stock-out">Rupture de stock</span>;
  if (stock <= 5) return <span className="stock stock-low">Plus que {stock} en stock</span>;
  return <span className="stock stock-ok">En stock</span>;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const notify = useToast();

  function handleAdd() {
    addItem(product);
    notify(`${product.name} ajouté au panier`);
  }

  return (
    <article className="card product-card">
      <ProductVisual category={product.category} />
      <div className="product-card-body">
        <span className="eyebrow">{product.categoryLabel}</span>
        <h3>{product.name}</h3>
        <p className="muted clamp-2">{product.description}</p>
      </div>
      <div className="product-card-footer">
        <div>
          <div className="price">{formatPrice(product.price)}</div>
          <StockLabel stock={product.stock} />
        </div>
        <button className="btn btn-primary btn-sm" onClick={handleAdd} disabled={product.stock === 0}>
          Ajouter
        </button>
      </div>
    </article>
  );
}
