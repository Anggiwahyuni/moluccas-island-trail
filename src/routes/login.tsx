import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { LogIn, ShieldCheck, UserRound } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import hero from "@/assets/hero.jpg.asset.json";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { homePathForRole } from "@/lib/access";
import { useAuth } from "@/lib/auth";
import { DEMO_ACCOUNTS } from "@/lib/demo-accounts";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — MoluccasExplore" },
      { name: "description", content: "Masuk ke MoluccasExplore sebagai Admin atau Client." },
      { property: "og:title", content: "Login — MoluccasExplore" },
      { property: "og:description", content: "Masuk ke MoluccasExplore sebagai Admin atau Client." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = login(email, password);
    if (!found) {
      setError("Email atau kata sandi salah.");
      return;
    }
    setError("");
    void navigate({ to: homePathForRole(found.role) });
  };

  return (
    <SiteLayout>
      <section className="container-page py-12 sm:py-16">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-lift lg:grid-cols-2">
          <div className="relative isolate hidden min-h-[34rem] text-primary-foreground lg:block">
            <img
              src={hero.url}
              alt=""
              className="absolute inset-0 -z-20 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ocean-deep/90 to-ocean-deep/30" />
            <div className="flex h-full flex-col justify-end p-10">
              <h2 className="text-3xl font-semibold">Selamat datang kembali</h2>
              <p className="mt-3 max-w-sm text-primary-foreground/80">
                Masuk untuk melanjutkan menjelajahi destinasi wisata Maluku Utara.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <h1 className="text-3xl font-semibold text-foreground">Login</h1>

            {user ? (
              <div className="mt-6 rounded-2xl bg-accent p-5">
                <p className="text-sm text-accent-foreground">
                  Anda masuk sebagai <span className="font-semibold">{user.name}</span> (
                  {user.role === "admin" ? "Admin" : "Client"}).
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild>
                    <Link to={homePathForRole(user.role)}>
                      {user.role === "admin" ? "Buka Dashboard" : "Ke Beranda"}
                    </Link>
                  </Button>
                  <Button variant="outline" onClick={logout}>
                    Keluar
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-2 text-sm text-muted-foreground">
                  Masuk sebagai Admin untuk mengelola data wisata, atau sebagai Client untuk
                  menjelajah.
                </p>
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Kata sandi</Label>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error && (
                    <p role="alert" className="text-sm font-medium text-destructive">
                      {error}
                    </p>
                  )}
                  <Button type="submit" size="lg" className="w-full rounded-full">
                    <LogIn /> Masuk
                  </Button>
                </form>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Akun contoh
                  </p>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {DEMO_ACCOUNTS.map((account) => {
                      const Icon = account.role === "admin" ? ShieldCheck : UserRound;
                      return (
                        <li key={account.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setEmail(account.email);
                              setPassword(account.password);
                              setError("");
                            }}
                            className="flex w-full items-start gap-3 rounded-xl border border-border p-3.5 text-left transition-colors hover:border-turquoise hover:bg-accent/50"
                          >
                            <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-foreground">
                                Isi sebagai {account.role === "admin" ? "Admin" : "Client"}
                              </span>
                              <span className="block truncate text-xs text-muted-foreground">
                                {account.email}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
