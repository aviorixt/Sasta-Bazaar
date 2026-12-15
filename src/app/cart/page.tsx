"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-12">
      <h1 className="text-4xl font-extrabold text-navy">Shopping Cart</h1>
      <p className="mt-2 text-navy/60">Review your selected products.</p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-white p-12 text-center">
          <p className="text-6xl">🛒</p>
          <h2 className="mt-5 text-2xl font-bold text-navy">Your cart is empty</h2>
          <p className="mt-2 text-sm text-navy/60">Find something exciting for your little one!</p>
          <Link href="/products" className="mt-6 inline-block rounded-full bg-brand px-8 py-3 font-bold text-white">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-navy/10 bg-white p-4">
                <div className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${product.gradient} text-5xl`}>
                  {product.emoji}
                </div>

                <div className="min-w-0 flex-1">
                  <Link href={`/products/${product.slug}`} className="font-bold text-navy hover:text-brand">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm font-semibold text-brand">{formatPrice(product.price)}</p>

                  <div className="mt-3 flex items-center gap-3">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="h-8 w-8 rounded-lg border">−</button>
                    <span className="font-bold">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="h-8 w-8 rounded-lg border">+</button>
                    <button onClick={() => removeFromCart(product.id)} className="ml-3 text-xs font-semibold text-red-500">Remove</button>
                  </div>
                </div>

                <p className="font-bold text-navy">{formatPrice(product.price * quantity)}</p>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-navy/10 bg-white p-6">
            <h2 className="text-xl font-bold text-navy">Order Summary</h2>
            <div className="mt-5 flex justify-between text-sm text-navy/60">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="mt-3 flex justify-between text-sm text-navy/60">
              <span>Delivery</span>
              <span>Calculated later</span>
            </div>
            <div className="mt-5 border-t border-navy/10 pt-5">
              <div className="flex justify-between font-bold text-navy">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <Link href="/checkout" className="mt-6 block rounded-full bg-brand px-5 py-3 text-center font-bold text-white hover:bg-brand-dark">
                Proceed to Checkout
              </Link>
              <Link href="/products" className="mt-4 block text-center text-sm font-semibold text-brand">
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}