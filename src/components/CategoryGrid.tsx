import Link from "next/link";
import { categories, getProductsByCategory } from "@/lib/products";

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {categories.map((category) => {
        const count = getProductsByCategory(category.slug).length;

        return (
          <Link
            key={category.slug}
            href={`/category/${category.slug}`}
            className="group flex flex-col items-center rounded-2xl border border-navy/10 bg-white p-5 text-center transition hover:-translate-y-1 hover:border-brand hover:shadow-lg"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sun/30 text-5xl transition duration-300 group-hover:scale-110 group-hover:bg-brand/15">
              {category.emoji}
            </span>
            <h3 className="mt-4 text-base font-bold text-navy">
              {category.name}
            </h3>
            <p className="mt-1 text-xs text-navy/60">{category.tagline}</p>
            <p className="mt-2 text-xs font-bold text-brand">
              {count} {count === 1 ? "product" : "products"}
            </p>
          </Link>
        );
      })}
    </div>
  );
}