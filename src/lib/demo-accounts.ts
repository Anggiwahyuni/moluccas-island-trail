import type { SessionUser } from "@/types";

interface DemoAccount extends SessionUser {
  password: string;
}

/**
 * Akun contoh untuk tahap awal (belum aman untuk publik).
 * Diganti dengan login sungguhan pada tahap berikutnya.
 */
export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    id: "usr-admin",
    name: "Admin MoluccasExplore",
    email: "admin@moluccasexplore.id",
    password: "admin123",
    role: "admin",
  },
  {
    id: "usr-client",
    name: "Pengunjung",
    email: "client@moluccasexplore.id",
    password: "client123",
    role: "client",
  },
];

/** Mengembalikan pengguna bila email dan kata sandi cocok, selain itu null. */
export function authenticate(email: string, password: string): SessionUser | null {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email === email.trim().toLowerCase() && a.password === password,
  );
  if (!account) return null;
  return { id: account.id, name: account.name, email: account.email, role: account.role };
}
