import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, Check, MapPin, MapPinOff, Route as RouteIcon } from "lucide-react";

import { CategoryBadge } from "@/components/common/CategoryBadge";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DestinationGrid } from "@/components/destinations/DestinationGrid";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { seedDestinations } from "@/data/destinations";
import { useDestinations } from "@/lib/destinations-store";

export const Route = createFileRoute("/wisata/$slug")({
  head: ({ params }) => {
    const destination = seedDestinations.find((d) => d.slug === params.slug);
    const title = destination
      ? `${destination.name}, ${destination.regency} — MoluccasExplore`
      : "Detail Wisata — MoluccasExplore";
    const description =
      destination?.shortDescription ?? "Informasi destinasi wisata di Maluku Utara.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DetailWisataPage,
});

function DetailWisataPage() {
  const { slug } = Route.useParams();
  const { destinations, ready } = useDestinations();
  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <SiteLayout>
        <div className="container-page py-20">
          {ready ? (
            <EmptyState
              icon={MapPinOff}
              title="Destinasi tidak ditemukan"
              description="Destinasi yang Anda cari tidak ada di direktori kami."
              action={
                <Button asChild>
                  <Link to="/jelajahi">Kembali ke Jelajahi Wisata</Link>
                </Button>
              }
            />
          ) : (
            <p className="text-center text-sm text-muted-foreground">Memuat destinasi…</p>
          )}
        </div>
      </SiteLayout>
    );
  }

  const related = destinations
    .filter((d) => d.id !== destination.id)
    .sort(
      (a, b) =>
        Number(b.category === destination.category) - Number(a.category === destination.category),
    )
    .slice(0, 3);

  const info = [
    { icon: MapPin, label: "Lokasi", value: destination.location },
    { icon: CalendarDays, label: "Waktu terbaik", value: destination.bestTime },
    { icon: RouteIcon, label: "Akses", value: destination.access },
  ];

  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden text-primary-foreground">
        <img
          src={destination.image}
          alt={destination.name}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ocean-deep/90 via-ocean-deep/40 to-ocean-deep/50" />
        <div className="container-page flex min-h-[26rem] flex-col justify-end py-10 sm:min-h-[32rem]">
          <Link
            to="/jelajahi"
            className="mb-auto inline-flex w-fit items-center gap-2 rounded-full bg-background/15 px-4 py-2 text-sm font-medium backdrop-blur-sm hover:bg-background/25"
          >
            <ArrowLeft className="size-4" /> Jelajahi Wisata
          </Link>
          <CategoryBadge category={destination.category} className="w-fit" />
          <h1 className="mt-4 text-4xl font-semibold sm:text-6xl">{destination.name}</h1>
          <p className="mt-3 inline-flex items-center gap-2 text-primary-foreground/85">
            <MapPin className="size-4 shrink-0 text-turquoise" /> {destination.regency}
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">Tentang destinasi</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {destination.description}
          </p>

          <h2 className="mt-10 text-2xl font-semibold text-foreground">Daya tarik</h2>
          <ul className="mt-4 space-y-3">
            {destination.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-foreground">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tropical text-tropical-foreground">
                  <Check className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-2xl font-semibold text-foreground">Aktivitas</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {destination.activities.map((activity) => (
              <li
                key={activity}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground"
              >
                {activity}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-soft lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold text-foreground">Informasi kunjungan</h2>
          <dl className="mt-5 space-y-5">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="bg-secondary/60 py-14">
        <div className="container-page">
          <SectionHeading eyebrow="Lanjutkan menjelajah" title="Destinasi lainnya" />
          <div className="mt-8">
            <DestinationGrid destinations={related} />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
