import { cn } from "@/lib/utils";

interface LogoProps {
  /** "light" untuk latar gelap. */
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="bg-gradient-ocean grid size-9 shrink-0 place-items-center rounded-xl shadow-soft">
        <svg viewBox="0 0 64 64" className="size-6" aria-hidden="true">
          <path d="M32 14 46 40H18Z" className="fill-primary-foreground" />
          <path
            d="M12 46c5-4 9-4 13 0s9 4 13 0 9-4 14 0"
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            className="stroke-primary-foreground"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-xl font-semibold tracking-tight",
          tone === "light" ? "text-primary-foreground" : "text-foreground",
        )}
      >
        Moluccas
        <span className={tone === "light" ? "text-turquoise" : "text-primary"}>Explore</span>
      </span>
    </span>
  );
}
