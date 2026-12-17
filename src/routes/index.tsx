import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Compass, Landmark, Search, Ship } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import hero from "@/assets/hero.jpg.asset.json";
import { CATEGORY_ICONS } from "@/components/common/CategoryBadge";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DestinationGrid } from "@/components/destinations/DestinationGrid";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { useDestinations } from "@/lib/destinations-store";
import { CATEGORIES } from "@/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MoluccasExplore — Menjelajahi Destinasi Wisata Maluku Utara" },
      {
        name: "description",
        content:
          "Temukan pantai, pulau, danau, gunung, dan situs sejarah di seluruh Provinsi Maluku Utara bersama MoluccasExplore.",
      },
      { property: "og:title", content: "MoluccasExplore — Menjelajahi Destinasi Wisata Maluku Utara" },
      {
        property: "og:description",
        content:
          "Temukan pantai, pulau, danau, gunung, dan situs sejarah di seluruh Provinsi Maluku Utara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const REASONS = [
  {
    icon: Ship,
    title: "Negeri seribu pulau",
    text: "Dari Morotai hingga Halmahera, laut biru dan pulau-pulau kecil menanti untuk dijelajahi.",
  },
  {
    icon: Landmark,
    title: "Jejak jalur rempah",
    text: "Benteng dan kesultanan menyimpan kisah cengkih dan pala yang pernah dicari dunia.",
  },
  {
    icon: Compass,
    title: "Alam yang beragam",
    text: "Gunung api, danau, dan pantai berada berdekatan, mudah dirangkai dalam satu perjalanan.",
  },
] as const;

function HomePage() {
  const { destinations } = useDestinations();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const featured = destinations.filter((d) => d.featured).slice(0, 6);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    void navigate({ to: "/jelajahi", search: q ? { q } : {} });
  };

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden text-primary-foreground">
        <img
          src={hero.url}
          alt="Pulau gunung api dan laut biru turquoise di Maluku Utara"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-ocean-deep/75 via-ocean-deep/35 to-ocean-deep/85" />
        <div className="container-page flex min-h-[38rem] flex-col justify-center py-24 sm:min-h-[44rem]">
          <p className="text-xs font-semibold tracking-[0.25em] text-turquoise uppercase">
            MoluccasExplore
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-tight font-semibold sm:text-6xl">
            Menjelajahi Destinasi Wisata Maluku Utara
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            Direktori pantai, pulau, danau, gunung, dan situs sejarah dari seluruh penjuru provinsi
            kepulauan rempah.
          </p>

          <form
            onSubmit={handleSearch}
            role="search"
            className="mt-9 flex w-full max-w-xl items-center gap-2 rounded-full bg-background p-1.5 shadow-lift"
          >
            <Search className="ml-3 size-5 shrink-0 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Cari destinasi wisata"
              placeholder="Cari destinasi, mis. Dodola"
              className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-foreground outline-hidden placeholder:text-muted-foreground"
            />
            <Button type="submit" className="rounded-full px-6">
              Cari
            </Button>
          </form>

          <div className="mt-6">
            <Link
              to="/jelajahi"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground underline-offset-4 hover:underline"
            >
              Lihat semua destinasi <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow="Kategori"
          title="Pilih jenis wisata"
          description="Mulai dari suasana yang Anda cari, lalu temukan tempatnya."
        />
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const total = destinations.filter((d) => d.category === category).length;
            return (
              <li key={category}>
                <Link
                  to="/jelajahi"
                  search={{ kategori: category }}
                  className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-turquoise hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-foreground">{category}</span>
                    <span className="text-sm text-muted-foreground">{total} destinasi</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-secondary/60 py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Destinasi unggulan"
              title="Tempat yang layak masuk rencana Anda"
              description="Pilihan destinasi dari berbagai kabupaten dan kota di Maluku Utara."
            />
            <Button asChild variant="outline" className="rounded-full">
              <Link to="/jelajahi">
                Jelajahi Wisata <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="mt-10">
            <DestinationGrid destinations={featured} />
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          align="center"
          eyebrow="Mengapa Maluku Utara"
          title="Laut, rempah, dan gunung api dalam satu provinsi"
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-7 shadow-soft">
              <span className="grid size-12 place-items-center rounded-xl bg-tropical text-tropical-foreground">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-20">
        <div className="bg-gradient-ocean flex flex-col items-start gap-6 rounded-3xl px-7 py-12 text-primary-foreground shadow-lift sm:px-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">Siap menyusun perjalanan?</h2>
            <p className="mt-3 text-primary-foreground/80">
              Telusuri direktori dan temukan destinasi yang paling cocok untuk Anda.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link to="/jelajahi">
              Mulai Jelajahi <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
