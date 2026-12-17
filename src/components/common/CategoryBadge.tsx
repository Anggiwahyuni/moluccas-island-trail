import { Castle, Mountain, TreePalm, Waves, Droplets } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Category } from "@/types";

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  Pantai: Waves,
  Pulau: TreePalm,
  Danau: Droplets,
  Gunung: Mountain,
  Sejarah: Castle,
};

export function CategoryBadge({ category, className }: { category: Category; className?: string }) {
  const Icon = CATEGORY_ICONS[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground",
        className,
      )}
    >
      <Icon className="size-3.5" /> {category}
    </span>
  );
}
