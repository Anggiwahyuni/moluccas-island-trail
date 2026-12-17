import { useEffect, useState } from "react";

import { seedDestinations } from "@/data/destinations";
import { STORAGE_KEYS, readStorage, writeStorage } from "@/lib/storage";
import type { Destination } from "@/types";

/** Membaca data wisata dari LocalStorage; mengisinya dengan data awal bila kosong. */
export function loadDestinations(): Destination[] {
  const stored = readStorage<Destination[] | null>(STORAGE_KEYS.destinations, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  writeStorage(STORAGE_KEYS.destinations, seedDestinations);
  return seedDestinations;
}

export function saveDestinations(list: Destination[]): void {
  writeStorage(STORAGE_KEYS.destinations, list);
}

/** Data wisata untuk komponen: data awal saat render pertama, lalu isi LocalStorage. */
export function useDestinations() {
  const [destinations, setDestinations] = useState<Destination[]>(seedDestinations);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDestinations(loadDestinations());
    setReady(true);
  }, []);

  return { destinations, ready };
}
