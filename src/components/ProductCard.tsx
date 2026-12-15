import Link from "next/link";
import type { Product } from "@/types";
import { discountPercent, formatPrice } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.price, product.mrp);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Picture area */}
      <div
        className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${product.gradient}`}
      >
        <span className="text-7xl transition duration-300 group-hover:scale-110 sm:text-8xl">
          {product.emoji}
        </span>

        {/* Badges (top left) */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.bestseller && (
            <span className="rounded-full bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              New
            </span>
          )}
        </div>

        {/* Discount (top right) */}
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
            {discount}% OFF
          </span>
        )}

        {/* Out of stock overlay */}
        {outOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <span className="rounded-full bg-navy px-4 py-1.5 text-sm font-bold text-white">
              Out of stock
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold text-navy/50">
          Age: {product.ageGroup}
        </p>

        <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-navy transition group-hover:text-brand">
          {product.name}
        </h3>

        <p className="mt-1.5 text-sm font-semibold text-navy/70">
          <span className="text-sun">★</span> {product.rating}{" "}
          <span className="font-normal text-navy/50">({product.reviews})</span>
        </p>

        <div className="mt-auto pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-heading text-xl font-bold text-navy">
              {formatPrice(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-sm text-navy/40 line-through">
                {formatPrice(product.mrp)}
              </span>
            )}
          </div>

          {lowStock && (
            <p className="mt-1 text-xs font-semibold text-brand">
              Only {product.stock} left!
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}