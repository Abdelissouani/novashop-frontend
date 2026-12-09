"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { api } from "@/lib/api";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function OrderPage() {
  const { reference } = useParams<{ reference: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique de l'URL côté navigateur
    setIsNew(new URLSearchParams(window.location.search).has("new"));
    api.order(reference).then(setOrder).catch(() => setError("Commande introuvable"));
  }, [reference]);

  if (error) return <div className="empty card">{error}</div>;
  if (!order) return <div className="empty">Chargement…</div>;

  return (
    <>
      {isNew && (
        <div className="success-banner">
          <span className="big" aria-hidden>✓</span>
          <div>
            <strong>Merci {order.customerName} !</strong>
            <div>Votre commande {order.reference} est enregistrée.</div>
          </div>
        </div>
      )}

      <div className="page-head">
        <div>
          <h1>Commande {order.reference}</h1>
          <p className="muted">Passée le {formatDateTime(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="two-cols">
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr><th>Produit</th><th className="num">Prix</th><th className="num">Qté</th><th className="num">Total</th></tr>
            </thead>
            <tbody>
              {order.lines.map((line) => (
                <tr key={line.productId}>
                  <td>{line.productName}</td>
                  <td className="num">{formatPrice(line.unitPrice)}</td>
                  <td className="num">{line.quantity}</td>
                  <td className="num">{formatPrice(line.lineTotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="card card-pad summary">
          <div className="summary-row"><span>Sous-total</span><span>{formatPrice(order.subtotal)}</span></div>
          {order.discount > 0 && (
            <div className="summary-row discount">
              <span>Remise ({order.promoCode})</span><span>− {formatPrice(order.discount)}</span>
            </div>
          )}
          <div className="summary-total"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          <div className="small muted">
            Livraison : {order.shippingAddress}<br />{order.customerEmail}
          </div>
          <Link href="/" className="btn btn-ghost">Continuer mes achats</Link>
        </aside>
      </div>
    </>
  );
}
