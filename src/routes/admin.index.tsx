import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Building2, Layers, MapPinned, Star } from "lucide-react";

import { CategoryBadge } from "@/components/common/CategoryBadge";
import { StatCard } from "@/components/common/StatCard";
import { Button } from "@/components/ui/button";
import { useDestinations } from "@/lib/destinations-store";
import { CATEGORIES } from "@/types";

export const Route = createFileRoute("/admin/")({
  component: AdminOverviewPage,
});

function AdminOverviewPage() {
  const { destinations } = useDestinations();
  const total = destinations.length;
  const regencies = new Set(destinations.map((d) => d.regency)).size;
  const usedCategories = new Set(destinations.map((d) => d.category)).size;
  const featured = destinations.filter((d) => d.featured).length;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Dashboard Admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan data wisata yang tampil di MoluccasExplore.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total destinasi" value={total} icon={MapPinned} />
        <StatCard label="Unggulan" value={featured} icon={Star} />
        <StatCard label="Kategori terisi" value={usedCategories} icon={Layers} />
        <StatCard label="Kabupaten/Kota" value={regencies} icon={Building2} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-foreground">Destinasi per kategori</h2>
          <ul className="mt-5 space-y-4">
            {CATEGORIES.map((category) => {
              const count = destinations.filter((d) => d.category === category).length;
              const percent = total > 0 ? Math.round((count / total) * 100) : 0;
              return (
                <li key={category}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <CategoryBadge category={category} />
                    <span className="font-semibold text-foreground">{count}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="bg-gradient-ocean h-full rounded-full"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-foreground">Data wisata terbaru</h2>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/wisata">
                Lihat semua <ArrowRight />
              </Link>
            </Button>
          </div>
          <ul className="mt-5 divide-y divide-border">
            {destinations.slice(0, 5).map((d) => (
              <li
                key={d.id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3"
              >
                <img
                  src={d.image}
                  alt=""
                  loading="lazy"
                  className="size-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{d.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{d.regency}</p>
                </div>
                <CategoryBadge category={d.category} className="hidden sm:inline-flex" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
