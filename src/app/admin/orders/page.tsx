"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Pagination } from "@/components/Pagination";
import { StatusBadge } from "@/components/StatusBadge";
import { useToast } from "@/context/ToastContext";
import { ApiError, api } from "@/lib/api";
import { STATUS_ACTIONS, STATUS_LABELS, formatDateTime, formatPrice } from "@/lib/format";
import type { OrderStatus, OrderSummary, PageResponse } from "@/lib/types";

/**
 * Back-office : liste des commandes et changement de statut.
 * Les boutons affichés viennent de "nextStatuses" renvoyé par le backend : la règle reste côté serveur.
 */
export default function AdminOrdersPage() {
  const notify = useToast();
  const [page, setPage] = useState(0);
  const [orders, setOrders] = useState<PageResponse<OrderSummary> | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    api.orders(page).then(setOrders).catch(() => setError("Impossible de charger les commandes"));
  }, [page]);

  useEffect(() => { load(); }, [load]);

  async function changeStatus(reference: string, status: OrderStatus) {
    try {
      await api.changeStatus(reference, status);
      notify(`Commande ${reference} : ${STATUS_LABELS[status]}`);
      load();
    } catch (e) {
      notify(e instanceof ApiError ? e.message : "Changement de statut impossible", "error");
    }
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Commandes</h1>
          <p className="muted">{orders ? `${orders.totalElements} commande(s)` : "Chargement…"}</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {orders && orders.content.length === 0 && (
        <div className="empty card">Aucune commande pour le moment. Passez-en une depuis le catalogue.</div>
      )}

      {orders && orders.content.length > 0 && (
        <div className="card table-wrap">
          <table className="table">
            <thead>
              <tr><th>Référence</th><th>Client</th><th>Date</th><th>Statut</th><th className="num">Total</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {orders.content.map((order) => (
                <tr key={order.reference}>
                  <td><Link href={`/orders/${order.reference}`}>{order.reference}</Link></td>
                  <td>{order.customerName}</td>
                  <td>{formatDateTime(order.createdAt)}</td>
                  <td><StatusBadge status={order.status} /></td>
                  <td className="num">{formatPrice(order.total)}</td>
                  <td>
                    <div className="row">
                      {order.nextStatuses.map((status) => (
                        <button
                          key={status}
                          className={status === "CANCELLED" ? "btn btn-danger btn-sm" : "btn btn-ghost btn-sm"}
                          onClick={() => changeStatus(order.reference, status)}
                        >
                          {STATUS_ACTIONS[status]}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {orders && <Pagination page={orders.page} totalPages={orders.totalPages} onChange={setPage} />}
    </>
  );
}
