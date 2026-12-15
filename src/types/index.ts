export type CategorySlug =
  | "ride-on-cars"
  | "scooters"
  | "bikes"
  | "jeeps"
  | "toys";

export interface Category {
  slug: CategorySlug;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  mrp: number;
  emoji: string;
  gradient: string;
  shortDescription: string;
  description: string;
  ageGroup: string;
  specs: ProductSpec[];
  features: string[];
  stock: number;
  rating: number;
  reviews: number;
  bestseller?: boolean;
  isNew?: boolean;
}