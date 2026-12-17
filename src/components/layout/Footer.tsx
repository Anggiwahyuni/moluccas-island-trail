import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/common/Logo";
import { CATEGORIES } from "@/types";

export function Footer() {
  return (
    <footer className="bg-ocean-deep text-primary-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Menjelajahi Destinasi Wisata Maluku Utara. Direktori dan promosi destinasi wisata di
            seluruh Provinsi Maluku Utara.
          </p>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-turquoise uppercase">
            Jelajahi
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            <li>
              <Link to="/" className="hover:text-primary-foreground">
                Home
              </Link>
            </li>
            <li>
              <Link to="/jelajahi" className="hover:text-primary-foreground">
                Jelajahi Wisata
              </Link>
            </li>
            <li>
              <Link to="/tentang" className="hover:text-primary-foreground">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:text-primary-foreground">
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-wide text-turquoise uppercase">
            Kategori
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link
                  to="/jelajahi"
                  search={{ kategori: category }}
                  className="hover:text-primary-foreground"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="container-page py-5 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} MoluccasExplore. Maluku Utara, Indonesia.
        </p>
      </div>
    </footer>
  );
}
