export type Role = "admin" | "client";

export const CATEGORIES = ["Pantai", "Pulau", "Danau", "Gunung", "Sejarah"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Kabupaten/Kota */
  regency: string;
  location: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  activities: string[];
  bestTime: string;
  access: string;
  image: string;
  featured: boolean;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}
