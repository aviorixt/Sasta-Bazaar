import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-2xl font-extrabold">
            Sasta <span className="text-brand">Bazzar</span>
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/65">
            Bringing smiles to little faces with exciting ride-on cars,
            scooters, bikes, jeeps and toys.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/products">All Products</Link></li>
            <li><Link href="/cart">Shopping Cart</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold">Categories</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/65">
            <li><Link href="/category/ride-on-cars">Ride-on Cars</Link></li>
            <li><Link href="/category/scooters">Scooters</Link></li>
            <li><Link href="/category/bikes">Bikes</Link></li>
            <li><Link href="/category/jeeps">Jeeps</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold">Need Help?</h3>
          <p className="mt-4 text-sm leading-6 text-white/65">
            Have questions about a product? Contact our team for assistance.
          </p>
          <p className="mt-3 text-sm font-semibold text-sun">
            Contact details coming soon
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Sasta Bazzar. All rights reserved.
      </div>
    </footer>
  );
}