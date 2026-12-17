import { Link, useNavigate } from "@tanstack/react-router";
import { LayoutDashboard, LogIn, LogOut, Menu, UserRound, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

const NAV_LINKS = [
  { to: "/", label: "Home", exact: true },
  { to: "/jelajahi", label: "Jelajahi Wisata", exact: false },
  { to: "/tentang", label: "Tentang Kami", exact: false },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    void navigate({ to: "/" });
  };

  const account = user ? (
    <>
      <span className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-foreground">
        <UserRound className="size-4 shrink-0 text-primary" />
        <span className="truncate">{user.name}</span>
      </span>
      {user.role === "admin" && (
        <Button asChild variant="outline" size="sm">
          <Link to="/admin" onClick={() => setOpen(false)}>
            <LayoutDashboard /> Dashboard
          </Link>
        </Button>
      )}
      <Button variant="ghost" size="sm" onClick={handleLogout}>
        <LogOut /> Keluar
      </Button>
    </>
  ) : (
    <Button asChild size="sm" className="rounded-full px-5">
      <Link to="/login" onClick={() => setOpen(false)}>
        <LogIn /> Login
      </Link>
    </Button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="MoluccasExplore, ke beranda" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.exact }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "bg-accent text-accent-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">{account}</div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav aria-label="Navigasi seluler" className="container-page flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.exact }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground"
                activeProps={{ className: "bg-accent text-accent-foreground" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-4">
              {account}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
