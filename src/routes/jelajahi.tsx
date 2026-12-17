import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { DestinationGrid } from "@/components/destinations/DestinationGrid";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useDestinations } from "@/lib/destinations-store";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/types";

interface JelajahiSearch {
  q?: string;
  kategori?: string;
}

export const Route = createFileRoute("/jelajahi")({
  validateSearch: (search: Record<string, unknown>): JelajahiSearch => {
    const result: JelajahiSearch = {};
    const q = search["q"];
    const kategori = search["kategori"];
    if (typeof q === "string" && q.trim()) result.q = q;
    if (typeof kategori === "string" && kategori) result.kategori = kategori;
    return result;
  },
  head: () => ({
    meta: [
      { title: "Jelajahi Wisata Maluku Utara — MoluccasExplore" },
      {
        name: "description",
        content:
          "Cari dan saring destinasi wisata Maluku Utara berdasarkan nama, lokasi, dan kategori.",
      },
      { property: "og:title", content: "Jelajahi Wisata Maluku Utara — MoluccasExplore" },
      {
        property: "og:description",
        content: "Cari dan saring destinasi wisata Maluku Utara berdasarkan nama dan kategori.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JelajahiPage,
});

function JelajahiPage() {
  const { q = "", kategori } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { destinations } = useDestinations();

  const update = (nextQ: string, nextKategori: string | undefined) => {
    const next: JelajahiSearch = {};
    if (nextQ) next.q = nextQ;
    if (nextKategori) next.kategori = nextKategori;
    void navigate({ to: ".", search: next, replace: true });
  };

  const keyword = q.trim().toLowerCase();
  const results = destinations.filter((d) => {
    const matchCategory = !kategori || d.category === kategori;
    const matchKeyword =
      !keyword ||
      [d.name, d.regency, d.location, d.shortDescription].some((text) =>
        text.toLowerCase().includes(keyword),
      );
    return matchCategory && matchKeyword;
  });

  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
      active
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-card text-muted-foreground hover:border-turquoise hover:text-foreground",
    );

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Direktori wisata"
        title="Jelajahi Wisata"
        description="Telusuri destinasi di seluruh Maluku Utara. Cari berdasarkan nama atau lokasi, lalu saring menurut kategori."
      >
        <div
          role="search"
          className="flex w-full max-w-xl items-center gap-2 rounded-full bg-background p-1.5 shadow-lift"
        >
          <Search className="ml-3 size-5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={(e) => update(e.target.value, kategori)}
            aria-label="Cari destinasi wisata"
            placeholder="Cari nama destinasi atau lokasi"
            className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
          />
        </div>
      </PageHeader>

      <section className="container-page py-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Saring kategori">
          <button
            type="button"
            aria-pressed={!kategori}
            className={chip(!kategori)}
            onClick={() => update(q, undefined)}
          >
            Semua
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={kategori === category}
              className={chip(kategori === category)}
              onClick={() => update(q, category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Menampilkan <span className="font-semibold text-foreground">{results.length}</span>{" "}
          destinasi
        </p>

        <div className="mt-6">
          {results.length > 0 ? (
            <DestinationGrid destinations={results} />
          ) : (
            <EmptyState
              icon={SearchX}
              title="Destinasi tidak ditemukan"
              description="Coba kata kunci lain atau hapus saringan untuk melihat semua destinasi."
              action={<Button onClick={() => update("", undefined)}>Tampilkan semua</Button>}
            />
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
