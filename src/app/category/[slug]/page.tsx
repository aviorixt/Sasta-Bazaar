import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { categories, getProductsByCategory } from "@/lib/products";
import type { CategorySlug } from "@/types";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const categoryProducts = getProductsByCategory(category.slug as CategorySlug);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Shop by category</p>
      <h1 className="mt-2 text-4xl font-extrabold text-navy">
        {category.emoji} {category.name}
      </h1>
      <p className="mt-3 text-navy/60">{category.description}</p>

      {categoryProducts.length ? (
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-2xl bg-white p-8 text-center text-navy/60">
          Products coming soon.
        </p>
      )}
    </main>
  );
}