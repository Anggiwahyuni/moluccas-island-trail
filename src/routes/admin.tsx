import { Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { AccessDenied } from "@/components/auth/AccessDenied";
import { AdminShell } from "@/components/layout/AdminShell";
import { checkAccess } from "@/lib/access";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin — MoluccasExplore" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminLayout,
});

/** Semua halaman /admin lewat sini: hanya role admin yang boleh masuk. */
function AdminLayout() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const access = checkAccess(user, ["admin"]);

  useEffect(() => {
    if (ready && access === "login-required") void navigate({ to: "/login", replace: true });
  }, [ready, access, navigate]);

  if (!ready || access === "login-required") {
    return (
      <div className="grid min-h-screen place-items-center bg-muted">
        <p className="text-sm text-muted-foreground">Memeriksa akses…</p>
      </div>
    );
  }

  if (access === "forbidden") return <AccessDenied />;

  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}
