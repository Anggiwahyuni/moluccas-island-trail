import { Link, createFileRoute } from "@tanstack/react-router";
import { Eye, Search, Star } from "lucide-react";
import { useState } from "react";

import { CategoryBadge } from "@/components/common/CategoryBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDestinations } from "@/lib/destinations-store";

export const Route = createFileRoute("/admin/wisata")({
  head: () => ({
    meta: [
      { title: "Data Wisata — Dashboard Admin MoluccasExplore" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminWisataPage,
});

function AdminWisataPage() {
  const { destinations } = useDestinations();
  const [query, setQuery] = useState("");
  const keyword = query.trim().toLowerCase();
  const rows = destinations.filter(
    (d) =>
      !keyword ||
      [d.name, d.regency, d.category].some((text) => text.toLowerCase().includes(keyword)),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Data Wisata</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Daftar destinasi yang tampil di situs. Tambah, ubah, dan hapus data disiapkan pada
            tahap berikutnya.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari data wisata"
            placeholder="Cari nama, lokasi, kategori"
            className="bg-card pl-9"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Destinasi</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Kabupaten/Kota</TableHead>
              <TableHead>Unggulan</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((d) => (
              <TableRow key={d.id}>
                <TableCell>
                  <div className="flex min-w-48 items-center gap-3">
                    <img
                      src={d.image}
                      alt=""
                      loading="lazy"
                      className="size-11 shrink-0 rounded-lg object-cover"
                    />
                    <span className="font-semibold text-foreground">{d.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <CategoryBadge category={d.category} />
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {d.regency}
                </TableCell>
                <TableCell>
                  {d.featured ? (
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-tropical">
                      <Star className="size-4" /> Ya
                    </span>
                  ) : (
                    <span className="text-sm text-muted-foreground">Tidak</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="outline" size="sm">
                    <Link to="/wisata/$slug" params={{ slug: d.slug }}>
                      <Eye /> Lihat
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                  Tidak ada data yang cocok dengan pencarian.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
