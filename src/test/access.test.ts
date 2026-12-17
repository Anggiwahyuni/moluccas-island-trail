import { describe, expect, it } from "vitest";

import { checkAccess, homePathForRole } from "@/lib/access";
import { authenticate } from "@/lib/demo-accounts";

describe("pembatasan akses berdasarkan role", () => {
  it("admin boleh membuka dashboard admin", () => {
    expect(checkAccess({ role: "admin" }, ["admin"])).toBe("allowed");
  });

  it("client tidak boleh membuka dashboard admin", () => {
    expect(checkAccess({ role: "client" }, ["admin"])).toBe("forbidden");
  });

  it("pengunjung yang belum login diminta login", () => {
    expect(checkAccess(null, ["admin"])).toBe("login-required");
  });

  it("setelah login, admin ke dashboard dan client ke beranda", () => {
    expect(homePathForRole("admin")).toBe("/admin");
    expect(homePathForRole("client")).toBe("/");
  });
});

describe("login akun contoh", () => {
  it("mengenali role dari akun", () => {
    expect(authenticate("admin@moluccasexplore.id", "admin123")?.role).toBe("admin");
    expect(authenticate("client@moluccasexplore.id", "client123")?.role).toBe("client");
  });

  it("menolak kata sandi yang salah", () => {
    expect(authenticate("admin@moluccasexplore.id", "salah")).toBeNull();
  });
});
