import type { Role, SessionUser } from "@/types";

export type AccessResult = "allowed" | "login-required" | "forbidden";

/** Menentukan apakah pengguna boleh membuka area yang hanya untuk role tertentu. */
export function checkAccess(
  user: Pick<SessionUser, "role"> | null,
  allowedRoles: readonly Role[],
): AccessResult {
  if (!user) return "login-required";
  return allowedRoles.includes(user.role) ? "allowed" : "forbidden";
}

/** Halaman tujuan setelah login, sesuai role. */
export function homePathForRole(role: Role): "/admin" | "/" {
  return role === "admin" ? "/admin" : "/";
}
