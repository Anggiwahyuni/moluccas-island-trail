import { Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";

/** Ditampilkan saat pengguna login tetapi role-nya tidak diizinkan. */
export function AccessDenied() {
  return (
    <SiteLayout>
      <div className="container-page py-20">
        <EmptyState
          icon={ShieldAlert}
          title="Akses ditolak"
          description="Halaman ini hanya untuk Admin. Akun Anda dapat menjelajahi destinasi wisata seperti biasa."
          action={
            <Button asChild>
              <Link to="/jelajahi">Jelajahi Wisata</Link>
            </Button>
          }
        />
      </div>
    </SiteLayout>
  );
}
