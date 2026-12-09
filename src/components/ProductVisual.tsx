import { CATEGORY_ICONS } from "@/lib/format";
import type { Category } from "@/lib/types";

/** Visuel de produit généré (dégradé par catégorie) : aucune dépendance à des images externes. */
export function ProductVisual({ category, size = "md" }: { category: Category; size?: "sm" | "md" }) {
  return (
    <div className={`product-visual visual-${category.toLowerCase()} visual-${size}`} aria-hidden>
      <span>{CATEGORY_ICONS[category]}</span>
    </div>
  );
}
