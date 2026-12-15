
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  function updateField(field: string, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <p className="text-6xl">🎉</p>
          <h1 className="mt-5 text-3xl font-extrabold text-navy">
            Checkout Preview Complete!
          </h1>
          <p className="mt-4 text-navy/60">
            Your sample order details have been reviewed successfully.
            This is a demonstration only. No real order has been placed.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="rounded-3xl bg-white p-10">
          <p className="text-6xl">🛒</p>
          <h1 className="mt-5 text-3xl font-extrabold text-navy">
            Your cart is empty
          </h1>
          <Link
            href="/products"
            className="mt-7 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12">
      <p className="text-sm font-bold uppercase tracking-widest text-brand">
        Almost there!
      </p>
      <h1 className="mt-2 text-4xl font-extrabold text-navy">Checkout</h1>
      <p className="mt-3 text-navy/60">
        Enter your details to preview the checkout experience.
      </p>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-xl font-bold text-navy">
              Customer Information
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-navy">
                Full Name *
                <input
                  required
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>

              <label className="text-sm font-semibold text-navy">
                Phone Number *
                <input
                  required
                  type="tel"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>

              <label className="text-sm font-semibold text-navy sm:col-span-2">
                Email Address
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>
            </div>
          </section>

          <section className="rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-xl font-bold text-navy">
              Delivery Address
            </h2>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-semibold text-navy sm:col-span-2">
                House No., Street and Area *
                <textarea
                  required
                  rows={3}
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Enter your complete address"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>

              <label className="text-sm font-semibold text-navy">
                City *
                <input
                  required
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="City"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>

              <label className="text-sm font-semibold text-navy">
                State *
                <input
                  required
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="State"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>

              <label className="text-sm font-semibold text-navy">
                PIN Code *
                <input
                  required
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) => updateField("pincode", e.target.value)}
                  placeholder="6-digit PIN code"
                  className="mt-2 w-full rounded-xl border border-navy/15 p-3 font-normal outline-none focus:border-brand"
                />
              </label>
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-navy/10 bg-white p-6">
          <h2 className="text-xl font-bold text-navy">Order Summary</h2>

          <div className="mt-5 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between gap-3 text-sm">
                <span className="text-navy/70">
                  {product.name} × {quantity}
                </span>
                <span className="shrink-0 font-semibold text-navy">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-navy/10 pt-5">
            <div className="flex justify-between text-sm text-navy/60">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm text-navy/60">
              <span>Delivery</span>
              <span>To be confirmed</span>
            </div>
            <div className="mt-5 flex justify-between text-lg font-extrabold text-navy">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-brand px-5 py-3.5 font-bold text-white transition hover:bg-brand-dark"
          >
            Preview Order
          </button>

          <p className="mt-4 text-center text-xs leading-5 text-navy/50">
            Prototype only. No payment, order placement or customer data
            transmission takes place.
          </p>
        </aside>
      </form>
    </main>
  );
}
