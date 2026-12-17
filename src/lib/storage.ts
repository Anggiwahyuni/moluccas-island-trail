/** Akses LocalStorage yang aman dipanggil di server maupun browser. */
const hasStorage = () => typeof window !== "undefined" && !!window.localStorage;

export function readStorage<T>(key: string, fallback: T): T {
  if (!hasStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Penyimpanan penuh atau diblokir: abaikan, data tetap ada di memori.
  }
}

export function removeStorage(key: string): void {
  if (!hasStorage()) return;
  window.localStorage.removeItem(key);
}

export const STORAGE_KEYS = {
  session: "moluccasexplore:session:v1",
  destinations: "moluccasexplore:destinations:v1",
} as const;
