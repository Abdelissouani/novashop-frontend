"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ProductVisual } from "@/components/ProductVisual";
import { QuantityStepper } from "@/components/QuantityStepper";
import { useCart } from "@/context/CartContext";
import { ApiError, api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { Quote } from "@/lib/types";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, clear } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);

  const [customer, setCustomer] = useState({ customerName: "", customerEmail: "", shippingAddress: "" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [placedReference, setPlacedReference] = useState<string | null>(null);

  const orderItems = items.map((item) => ({ productId: item.productId, quantity: item.quantity }));
  const itemsKey = JSON.stringify(orderItems);

  // Les totaux sont toujours calculés par le backend (POST /api/orders/quote).
  useEffect(() => {
    if (itemsKey === "[]") return;
    let ignore = false;
    api.quote(JSON.parse(itemsKey) as typeof orderItems, appliedCode)
      .then((result) => { if (!ignore) setQuote(result); })
      .catch((error: unknown) => {
        if (ignore) return;
        // Le code promo ne s'applique pas (ou plus) : on le retire et on explique pourquoi.
        if (appliedCode) {
          setPromoError(error instanceof ApiError ? error.message : "Code promo refusé");
          setAppliedCode(null);
        }
      });
    return () => { ignore = true; };
  }, [itemsKey, appliedCode]);

  function applyPromo(event: FormEvent) {
    event.preventDefault();
    setPromoError(null);
    setAppliedCode(promoInput.trim() || null);
  }

  async function placeOrder(event: FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setFormError(null);
    try {
      const order = await api.placeOrder({ ...customer, items: orderItems, promoCode: appliedCode });
      setPlacedReference(order.reference);
      router.push(`/orders/${order.reference}?new=1`);
      clear();
    } catch (error) {
      if (error instanceof ApiError) {
        setFieldErrors(error.fieldErrors);
        setFormError(error.message);
      } else {
        setFormError("Impossible de passer la commande");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (placedReference) {
    return <div className="empty card">Commande {placedReference} enregistrée, redirection…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="empty card">
        <h1>Votre panier est vide</h1>
        <p>Ajoutez des produits depuis le catalogue.</p>
        <Link href="/" className="btn btn-primary">Voir le catalogue</Link>
      </div>
    );
  }

  const field = (name: keyof typeof customer, label: string, type = "text") => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        className={fieldErrors[name] ? "input invalid" : "input"}
        value={customer[name]}
        onChange={(e) => setCustomer({ ...customer, [name]: e.target.value })}
      />
      {fieldErrors[name] && <span className="field-error">{fieldErrors[name]}</span>}
    </div>
  );

  return (
    <>
      <div className="page-head"><h1>Panier</h1></div>
      <div className="two-cols">
        <div className="stack">
          <div className="card">
            {items.map((item) => (
              <div key={item.productId} className="cart-line">
                <ProductVisual category={item.category} size="sm" />
                <div>
                  <h3>{item.name}</h3>
                  <span className="muted small">{formatPrice(item.price)} l&apos;unité</span>
                </div>
                <QuantityStepper
                  value={item.quantity}
                  max={Math.min(item.stock, 99)}
                  onChange={(quantity) => updateQuantity(item.productId, quantity)}
                  label={`Quantité de ${item.name}`}
                />
                <span className="line-total">{formatPrice(item.price * item.quantity)}</span>
                <button className="icon-button" onClick={() => removeItem(item.productId)} aria-label={`Retirer ${item.name}`}>
                  ✕
                </button>
              </div>
            ))}
          </div>

          <form className="card card-pad stack" onSubmit={placeOrder} noValidate>
            <h2>Livraison</h2>
            {field("customerName", "Nom complet")}
            {field("customerEmail", "Email", "email")}
            {field("shippingAddress", "Adresse de livraison")}
            {formError && <div className="alert alert-error">{formError}</div>}
            <button className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? "Commande en cours…" : `Commander${quote ? ` · ${formatPrice(quote.total)}` : ""}`}
            </button>
          </form>
        </div>

        <aside className="card card-pad summary">
          <h2>Récapitulatif</h2>
          {appliedCode ? (
            <div className="applied-promo">
              <span>Code <strong>{appliedCode.toUpperCase()}</strong> appliqué</span>
              <button className="link-button" onClick={() => { setAppliedCode(null); setPromoInput(""); }}>Retirer</button>
            </div>
          ) : (
            <form className="promo-form" onSubmit={applyPromo}>
              <input
                className="input"
                placeholder="Code promo"
                aria-label="Code promo"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
              />
              <button className="btn btn-ghost" disabled={!promoInput.trim()}>Appliquer</button>
            </form>
          )}
          {promoError && <div className="alert alert-warning">{promoError}</div>}
          {quote && (
            <>
              <div className="summary-row"><span>Sous-total</span><span>{formatPrice(quote.subtotal)}</span></div>
              {quote.discount > 0 && (
                <div className="summary-row discount"><span>Remise</span><span>− {formatPrice(quote.discount)}</span></div>
              )}
              <div className="summary-total"><span>Total</span><span>{formatPrice(quote.total)}</span></div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
