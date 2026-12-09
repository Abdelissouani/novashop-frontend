import { CATEGORY_ICONS } from "@/lib/format";
import type { Category } from "@/lib/types";

export function ProductVisual({ category, size = "md" }: { category: Category; size?: "sm" | "md" }) {
  return (
    <div className={`product-visual visual-${category.toLowerCase()} visual-${size}`} aria-hidden>
      <span>{CATEGORY_ICONS[category]}</span>
    </div>
  );
}
