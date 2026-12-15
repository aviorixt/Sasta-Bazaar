import Link from "next/link";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import { formatPrice } from "@/lib/format";
import {
  getBestsellers,
  getNewArrivals,
  getProductsByCategory,
  products,
} from "@/lib/products";

function SectionHeading({
  title,
  subtitle,
  href,
  linkLabel,
}: {
  title: string;
  subtitle: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-navy/60 sm:text-base">{subtitle}</p>
      </div>
      {href && linkLabel && (
        <Link
          href={href}
          className="text-sm font-bold text-brand transition hover:text-brand-dark"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

const trustPoints = [
  { icon: "💵", title: "Cash on Delivery", text: "Pay when your order arrives" },
  { icon: "🚚", title: "Delivery across India", text: "Safe packing, on-time shipping" },
  { icon: "✅", title: "Quality checked", text: "Every toy tested before dispatch" },
  { icon: "💬", title: "Friendly support", text: "Real people, quick replies" },
];

const reasons = [
  {
    icon: "🛡️",
    title: "Child-safe designs",
    text: "Seat belts, speed limiters and soft-start motors on our ride-on range.",
  },
  {
    icon: "💰",
    title: "Honest low prices",
    text: "Big savings on top brands' style toys, with the MRP shown clearly.",
  },
  {
    icon: "🔧",
    title: "Easy to set up",
    text: "Simple assembly and clear instructions, so playtime starts fast.",
  },
];

export default function HomePage() {
  const bestsellers = getBestsellers().slice(0, 4);
  const newArrivals = getNewArrivals();
  const lowestPrice = Math.min(...products.map((p) => p.price));
  const lowestScooterPrice = Math.min(
    ...getProductsByCategory("scooters").map((p) => p.price)
  );

  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sun/30 via-background to-brand/10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          {/* Left side: text */}
          <div>
            <span className="inline-block rounded-full bg-mint/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-mint">
              New arrivals every week
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">
              Big smiles start with{" "}
              <span className="text-brand">the perfect ride</span>
            </h1>

            <p className="mt-5 max-w-lg text-base text-navy/70 sm:text-lg">
              Electric ride-on cars, scooters, bikes and jeeps for kids, at
              prices that make parents happy too. Delivered across India.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-brand px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
              >
                Shop Now
              </Link>
              <Link
                href="/category/ride-on-cars"
                className="rounded-full border-2 border-navy/15 bg-white px-8 py-3.5 text-base font-bold text-navy transition hover:border-brand hover:text-brand"
              >
                Explore Ride-on Cars
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-navy/70">
              <li>✅ Cash on Delivery</li>
              <li>✅ Safe, quality toys</li>
              <li>✅ Easy support</li>
            </ul>
          </div>

          {/* Right side: placeholder visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-sun/60" />
            <div className="relative flex aspect-square items-center justify-center rounded-3xl bg-white text-[8rem] shadow-xl sm:text-[10rem]">
              🏎️
            </div>
            <div className="absolute -bottom-4 -right-2 rounded-2xl bg-navy px-5 py-3 text-white shadow-lg">
              <p className="text-xs text-white/70">Starting from</p>
              <p className="font-heading text-xl font-bold">
                {formatPrice(lowestPrice)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-navy/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div key={point.title} className="flex items-center gap-3">
              <span className="text-3xl">{point.icon}</span>
              <div>
                <p className="text-sm font-bold text-navy">{point.title}</p>
                <p className="text-xs text-navy/60">{point.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading
          title="Shop by category"
          subtitle="Find the right ride for your little one"
        />
        <CategoryGrid />
      </section>

      {/* BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <SectionHeading
          title="Bestsellers"
          subtitle="The rides families love the most"
          href="/products"
          linkLabel="View all products"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* PROMO BANNERS */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/category/ride-on-cars"
            className="group relative overflow-hidden rounded-3xl bg-brand p-8 text-white transition hover:bg-brand-dark sm:p-10"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-white/80">
              Limited time offer
            </p>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Up to 40% off on Ride-on Cars
            </h3>
            <p className="mt-2 max-w-xs text-sm text-white/85">
              Remote control, music and lights included. Free of hidden costs.
            </p>
            <span className="mt-5 inline-block rounded-full bg-white px-6 py-2.5 text-sm font-bold text-brand">
              Shop cars
            </span>
            <span className="absolute -bottom-4 right-4 text-8xl opacity-90 transition duration-300 group-hover:scale-110 sm:text-9xl">
              🏎️
            </span>
          </Link>

          <Link
            href="/category/scooters"
            className="group relative overflow-hidden rounded-3xl bg-navy p-8 text-white transition hover:bg-navy/90 sm:p-10"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-sun">
              Scooters for every age
            </p>
            <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Scooters from {formatPrice(lowestScooterPrice)}
            </h3>
            <p className="mt-2 max-w-xs text-sm text-white/75">
              LED wheels, folding frames and safe speed limits.
            </p>
            <span className="mt-5 inline-block rounded-full bg-sun px-6 py-2.5 text-sm font-bold text-navy">
              Shop scooters
            </span>
            <span className="absolute -bottom-4 right-4 text-8xl opacity-90 transition duration-300 group-hover:scale-110 sm:text-9xl">
              🛴
            </span>
          </Link>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-7xl px-4 pb-14">
        <SectionHeading
          title="New arrivals"
          subtitle="Fresh picks, just added to the store"
          href="/products"
          linkLabel="See everything"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* WHY SASTA BAZZAR */}
      <section className="bg-sun/20">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <SectionHeading
            title="Why parents choose Sasta Bazzar"
            subtitle="Great toys, fair prices, and no surprises"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <span className="text-4xl">{reason.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-navy">
                  {reason.title}
                </h3>
                <p className="mt-1.5 text-sm text-navy/65">{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}