"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

const NAV = [
  { href: "/", label: "Catalogue" },
  { href: "/admin/orders", label: "Commandes" },
];

export function Header() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="NovaShop, accueil">
          <span className="logo-mark" aria-hidden>N</span>
          <span>Nova<strong>Shop</strong></span>
        </Link>
        <nav className="nav" aria-label="Navigation principale">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} className={active ? "nav-link active" : "nav-link"}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Link href="/cart" className="cart-button" aria-label={`Panier, ${totalItems} article(s)`}>
          🛒 Panier
          {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </Link>
      </div>
    </header>
  );
}
