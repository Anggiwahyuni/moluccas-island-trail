import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpenText, HeartHandshake, MapPinned, Megaphone } from "lucide-react";

import maitara from "@/assets/maitara.jpg.asset.json";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang Kami — MoluccasExplore" },
      {
        name: "description",
        content:
          "MoluccasExplore adalah direktori dan media promosi destinasi wisata di seluruh Provinsi Maluku Utara.",
      },
      { property: "og:title", content: "Tentang Kami — MoluccasExplore" },
      {
        property: "og:description",
        content: "Mengenal MoluccasExplore, direktori destinasi wisata Maluku Utara.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TentangPage,
});

const PILLARS = [
  {
    icon: MapPinned,
    title: "Direktori",
    text: "Mengumpulkan destinasi wisata dari seluruh kabupaten dan kota dalam satu tempat.",
  },
  {
    icon: Megaphone,
    title: "Promosi",
    text: "Memperkenalkan keindahan Maluku Utara kepada lebih banyak wisatawan.",
  },
  {
    icon: BookOpenText,
    title: "Informasi",
    text: "Menyajikan lokasi, daya tarik, dan cara menuju tiap destinasi dengan jelas.",
  },
  {
    icon: HeartHandshake,
    title: "Kebanggaan daerah",
    text: "Mengajak semua orang mengenal dan menjaga alam serta budaya Maluku Utara.",
  },
] as const;

function TentangPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Tentang kami"
        title="Mengenalkan Maluku Utara, satu destinasi setiap kali"
        description="MoluccasExplore adalah direktori dan media promosi destinasi wisata di seluruh Provinsi Maluku Utara."
      />

      <section className="container-page grid items-center gap-10 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Cerita kami" title="Mengapa MoluccasExplore dibuat" />
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Maluku Utara adalah provinsi kepulauan dengan laut yang jernih, gunung api, dan
              sejarah panjang sebagai pusat rempah dunia. Banyak destinasinya indah, tetapi
              informasinya masih tersebar.
            </p>
            <p>
              MoluccasExplore hadir untuk menyatukan informasi itu, agar wisatawan mudah menemukan
              tempat yang ingin dikunjungi dan destinasi lokal semakin dikenal.
            </p>
          </div>
        </div>
        <img
          src={maitara.url}
          alt="Dua pulau gunung api di perairan Maluku Utara"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
        />
      </section>

      <section className="bg-secondary/60 py-16">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card p-8 shadow-soft">
            <p className="text-xs font-semibold tracking-[0.2em] text-tropical uppercase">Visi</p>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">
              Menjadi pintu pertama untuk mengenal wisata Maluku Utara.
            </h2>
          </article>
          <article className="rounded-2xl border border-border bg-card p-8 shadow-soft">
            <p className="text-xs font-semibold tracking-[0.2em] text-tropical uppercase">Misi</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
              <li>Menyediakan direktori destinasi wisata yang mudah ditelusuri.</li>
              <li>Mempromosikan destinasi dari seluruh kabupaten dan kota.</li>
              <li>Menyajikan informasi yang membantu wisatawan merencanakan kunjungan.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="container-page py-16">
        <SectionHeading
          align="center"
          eyebrow="Yang kami lakukan"
          title="Empat hal yang menjadi fokus kami"
        />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" className="rounded-full">
            <Link to="/jelajahi">
              Jelajahi Wisata <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
