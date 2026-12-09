"use client";

import { useEffect, useState } from "react";
import { Pagination } from "@/components/Pagination";
import { ProductCard } from "@/components/ProductCard";
import { api } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import type { CategoryOption, PageResponse, Product, Promotion } from "@/lib/types";

const SORTS = [
  { value: "name,asc", label: "Nom (A → Z)" },
  { value: "price,asc", label: "Prix croissant" },
  { value: "price,desc", label: "Prix décroissant" },
];

export default function CatalogPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("name,asc");
  const [page, setPage] = useState(0);

  const [products, setProducts] = useState<PageResponse<Product> | null>(null);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Catégories et codes promo : chargés une seule fois.
  useEffect(() => {
    api.categories().then(setCategories).catch(() => setCategories([]));
    api.promotions().then(setPromotions).catch(() => setPromotions([]));
  }, []);

  // On attend 300 ms après la dernière frappe avant de lancer la recherche (une requête, pas une par touche).
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Recharge les produits quand un filtre change. "ignore" évite qu'une vieille réponse écrase la nouvelle.
  useEffect(() => {
    let ignore = false;
    api.searchProducts({ search: debouncedSearch, category, sort, page })
      .then((result) => { if (!ignore) { setProducts(result); setError(null); } })
      .catch(() => { if (!ignore) setError("Impossible de charger le catalogue. Le backend est-il démarré ?"); });
    return () => { ignore = true; };
  }, [debouncedSearch, category, sort, page]);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Catalogue</h1>
          <p className="muted">{products ? `${products.totalElements} produit(s)` : "Chargement…"}</p>
        </div>
      </div>

      {promotions.length > 0 && (
        <div className="promo-strip">
          {promotions.map((promo) => (
            <div key={promo.code} className="promo-chip">
              <code>{promo.code}</code>
              <span>
                {promo.description}
                {promo.minimumAmount > 0 && <span className="muted"> (dès {formatPrice(promo.minimumAmount)})</span>}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="filters">
        <input
          className="input"
          type="search"
          placeholder="Rechercher un produit…"
          aria-label="Rechercher un produit"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(0); }}
        />
        <select className="select" aria-label="Trier" value={sort} onChange={(e) => { setSort(e.target.value); setPage(0); }}>
          {SORTS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>

      <div className="chips" role="group" aria-label="Catégories">
        <button className={category === "" ? "chip active" : "chip"} onClick={() => { setCategory(""); setPage(0); }}>
          Toutes
        </button>
        {categories.map((option) => (
          <button
            key={option.code}
            className={category === option.code ? "chip active" : "chip"}
            onClick={() => { setCategory(option.code); setPage(0); }}
          >
            {option.label}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {products && products.content.length === 0 && (
        <div className="empty card">Aucun produit ne correspond à votre recherche.</div>
      )}

      <div className="grid">
        {products?.content.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>

      {products && <Pagination page={products.page} totalPages={products.totalPages} onChange={setPage} />}
    </>
  );
}
