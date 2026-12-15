"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      disabled={product.stock === 0}
      onClick={() => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
      }}
      className="w-full rounded-full bg-brand px-7 py-3.5 font-bold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {product.stock === 0 ? "Out of Stock" : added ? "✓ Added to Cart" : "Add to Cart"}
    </button>
  );
}