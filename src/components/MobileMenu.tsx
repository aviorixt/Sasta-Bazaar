"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Ride-on Cars", href: "/category/ride-on-cars" },
  { label: "Scooters", href: "/category/scooters" },
  { label: "Bikes", href: "/category/bikes" },
  { label: "Jeeps", href: "/category/jeeps" },
  { label: "All Toys", href: "/products" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        className="rounded-lg border border-navy/15 px-3 py-2 text-sm font-bold text-navy"
      >
        {open ? "✕ Close" : "☰ Menu"}
      </button>

      {open && (
        <nav className="absolute left-0 right-0 top-full border-t border-navy/10 bg-background px-5 py-4 shadow-lg">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-semibold text-navy hover:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}