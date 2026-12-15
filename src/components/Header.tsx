import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Ride-on Cars", href: "/category/ride-on-cars" },
  { label: "Scooters", href: "/category/scooters" },
  { label: "Bikes", href: "/category/bikes" },
  { label: "Jeeps", href: "/category/jeeps" },
  { label: "All Toys", href: "/products" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-background/95 backdrop-blur">
      <div className="bg-navy px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        Explore exciting rides and toys for little adventurers!
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-xl font-extrabold text-white">
            S
          </span>
          <span className="font-heading text-xl font-extrabold text-navy">
            Sasta <span className="text-brand">Bazzar</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-navy/80 transition hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MobileMenu />
          <Link
            href="/cart"
            className="rounded-full bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark sm:px-5"
          >
            🛒 Cart
          </Link>
        </div>
      </div>
    </header>
  );
}