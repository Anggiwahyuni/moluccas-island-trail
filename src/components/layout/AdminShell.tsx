import { Link, useNavigate } from "@tanstack/react-router";
import { ExternalLink, LayoutDashboard, LogOut, MapPinned } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const ADMIN_LINKS = [
  { to: "/admin", label: "Ringkasan", icon: LayoutDashboard, exact: true },
  { to: "/admin/wisata", label: "Data Wisata", icon: MapPinned, exact: false },
] as const;

/** Kerangka halaman Admin: menu samping dan area isi. */
export function AdminShell({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    void navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-muted lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="bg-sidebar text-sidebar-foreground lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 lg:flex-col lg:items-start lg:py-6">
          <Link to="/admin" aria-label="Dashboard Admin">
            <Logo tone="light" />
          </Link>
          <span className="rounded-full bg-sidebar-primary px-2.5 py-0.5 text-xs font-semibold text-sidebar-primary-foreground">
            Admin
          </span>
        </div>

        <nav
          aria-label="Menu admin"
          className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible"
        >
          {ADMIN_LINKS.map(({ to, label, icon: Icon, exact }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact }}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
            >
              <Icon className="size-4" /> {label}
            </Link>
          ))}
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <ExternalLink className="size-4" /> Lihat Situs
          </Link>
        </nav>

        <div className="hidden border-t border-sidebar-border p-4 lg:block">
          <p className="truncate text-sm font-semibold">{user?.name}</p>
          <p className="truncate text-xs text-sidebar-foreground/65">{user?.email}</p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex items-center justify-between gap-3 border-b border-border bg-background px-5 py-3 lg:px-8">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            Masuk sebagai <span className="font-semibold text-foreground">{user?.name}</span>
          </p>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut /> Keluar
          </Button>
        </header>
        <main className="px-5 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
