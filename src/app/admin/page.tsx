
import Link from "next/link";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/format";

const stats = [
  { label: "Total Orders", value: "128", icon: "📦" },
  { label: "Total Revenue", value: "₹4,85,600", icon: "💰" },
  { label: "Products", value: String(products.length), icon: "🧸" },
  { label: "Pending Orders", value: "12", icon: "⏳" },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#f5f6fa] px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              Store Management
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-navy sm:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-navy/60">
              Preview of a possible store management system.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:border-brand"
          >
            ← View Store
          </Link>
        </div>

        <div className="mt-5 rounded-xl border border-sun/50 bg-sun/15 p-4 text-sm font-medium text-navy">
          ⚠️ Demonstration dashboard — all order, revenue and activity figures
          below are fictional sample data, not actual business records.
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-navy/60">
                  {stat.label}
                </p>
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <p className="mt-4 text-3xl font-extrabold text-navy">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-navy">Product Catalogue</h2>
              <p className="mt-1 text-sm text-navy/50">
                Sample products currently displayed in the prototype.
              </p>
            </div>
            <span className="rounded-full bg-brand/10 px-4 py-2 text-xs font-bold text-brand">
              {products.length} Products
            </span>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy/10 text-navy/50">
                  <th className="pb-4">Product</th>
                  <th className="pb-4">Category</th>
                  <th className="pb-4">Price</th>
                  <th className="pb-4">Sample Stock</th>
                  <th className="pb-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-navy/5">
                    <td className="py-4 font-semibold text-navy">
                      <span className="mr-2 text-xl">{product.emoji}</span>
                      {product.name}
                    </td>
                    <td className="py-4 capitalize text-navy/60">
                      {product.category.replaceAll("-", " ")}
                    </td>
                    <td className="py-4 font-semibold text-navy">
                      {formatPrice(product.price)}
                    </td>
                    <td className="py-4 text-navy/60">{product.stock}</td>
                    <td className="py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                        product.stock > 0
                          ? "bg-mint/10 text-mint"
                          : "bg-red-100 text-red-600"
                      }`}>
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy">Order Management</h2>
            <p className="mt-2 text-sm leading-6 text-navy/60">
              A future admin system can let store owners view customer orders,
              update order status and manage deliveries.
            </p>
            <span className="mt-4 inline-block rounded-full bg-sun/20 px-3 py-1 text-xs font-bold text-navy">
              Planned Feature
            </span>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy">Store Settings</h2>
            <p className="mt-2 text-sm leading-6 text-navy/60">
              A future admin system can manage product details, prices,
              inventory, banners and customer enquiries.
            </p>
            <span className="mt-4 inline-block rounded-full bg-sun/20 px-3 py-1 text-xs font-bold text-navy">
              Planned Feature
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
