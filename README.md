# NovaShop — ecommerce-frontend

Interface du mini e-commerce NovaShop : **Next.js (App Router) · React · TypeScript**.

## Pages

| Route | Contenu |
|---|---|
| `/` | Catalogue : recherche, catégories, tri, pagination, codes promo |
| `/cart` | Panier, code promo, formulaire de commande |
| `/orders/[reference]` | Confirmation et détail d'une commande |
| `/admin/orders` | Liste des commandes et changement de statut |

## Choix techniques

- **Le backend calcule tout** : totaux, remises et stock viennent de l'API (`POST /api/orders/quote`).
- **Panier** : React Context + `localStorage` (`src/context/CartContext.tsx`).
- **Appels API** regroupés dans `src/lib/api.ts`, types alignés sur les DTO Java dans `src/lib/types.ts`.
- **Rewrites Next.js** : le navigateur appelle `/api/...`, Next relaie vers `BACKEND_URL`.
- Les erreurs de validation du backend s'affichent sous le bon champ du formulaire.

## Lancer

```bash
npm install
npm run dev          # http://localhost:3000 (backend attendu sur http://localhost:8080)
```

Variables : `BACKEND_URL` (URL de l'API vue par le serveur Next) et `BACKEND_PUBLIC_URL` (lien Swagger).

## Déploiement (Vercel)

Importer le dépôt, définir `BACKEND_URL` et `BACKEND_PUBLIC_URL` avec l'URL de l'API, déployer.
