import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">Our Collection</p>
      <h1 className="mt-2 text-4xl font-extrabold text-navy">All Products</h1>
      <p className="mt-3 text-navy/60">Explore exciting rides and toys for little adventurers.</p>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}