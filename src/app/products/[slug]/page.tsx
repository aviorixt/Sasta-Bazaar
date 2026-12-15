
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { formatPrice, discountPercent } from "@/lib/format";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product).slice(0, 4);
  const discount = discountPercent(product.price, product.mrp);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 text-sm text-navy/50">
        <Link href="/">Home</Link> /{" "}
        <Link href="/products">Products</Link> / {product.name}
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        <div
          className={`flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br ${product.gradient}`}
        >
          <span className="text-[10rem]">{product.emoji}</span>
        </div>

        <div className="py-4">
          <p className="font-bold uppercase tracking-widest text-brand">
            {product.category.replaceAll("-", " ")}
          </p>

          <h1 className="mt-3 text-4xl font-extrabold text-navy">
            {product.name}
          </h1>

          <p className="mt-3 text-sm text-navy/60">
            Age group: {product.ageGroup}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-extrabold text-navy">
              {formatPrice(product.price)}
            </span>

            {product.mrp > product.price && (
              <span className="text-lg text-navy/40 line-through">
                {formatPrice(product.mrp)}
              </span>
            )}

            {discount > 0 && (
              <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-bold text-brand">
                {discount}% OFF
              </span>
            )}
          </div>

          <p className="mt-6 leading-7 text-navy/70">
            {product.description}
          </p>

          <div className="mt-7 rounded-2xl bg-sun/15 p-5">
            <h2 className="font-bold text-navy">Product highlights</h2>
            <ul className="mt-3 space-y-2 text-sm text-navy/70">
              {product.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <h2 className="font-bold text-navy">Specifications</h2>
            <div className="mt-3 divide-y divide-navy/10 rounded-xl border border-navy/10 bg-white px-4">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 py-3 text-sm"
                >
                  <span className="text-navy/50">{spec.label}</span>
                  <span className="text-right font-semibold text-navy">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-brand/20 bg-brand/5 p-5">
            <p className="font-bold text-navy">
              Ready for a new adventure?
            </p>
            <p className="mt-1 text-sm text-navy/60">
              Add this product to your shopping cart.
            </p>
            <div className="mt-4">
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-extrabold text-navy">
            You may also like
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
