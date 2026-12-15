import type { Category, CategorySlug, Product } from "@/types";

export const categories: Category[] = [
  {
    slug: "ride-on-cars",
    name: "Ride-on Cars",
    emoji: "🏎️",
    tagline: "Battery-powered fun",
    description:
      "Electric ride-on cars with remote control, music and lights for little drivers.",
  },
  {
    slug: "jeeps",
    name: "Jeeps",
    emoji: "🚙",
    tagline: "Built for adventure",
    description:
      "Rugged ride-on jeeps with strong wheels and powerful motors for outdoor play.",
  },
  {
    slug: "scooters",
    name: "Scooters",
    emoji: "🛴",
    tagline: "Zoom around safely",
    description:
      "Electric and kick scooters with adjustable handles and bright LED wheels.",
  },
  {
    slug: "bikes",
    name: "Bikes",
    emoji: "🏍️",
    tagline: "Two wheels, big smiles",
    description:
      "Electric choppers and balance bikes that help kids build confidence.",
  },
  {
    slug: "toys",
    name: "Other Toys",
    emoji: "🚜",
    tagline: "More playtime picks",
    description:
      "Tractors, remote control vehicles and more toys kids will love.",
  },
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "mini-roadster-12v-electric-ride-on-car",
    name: "Mini Roadster 12V Electric Ride-on Car",
    category: "ride-on-cars",
    price: 8999,
    mrp: 14999,
    emoji: "🏎️",
    gradient: "from-brand/30 to-sun/40",
    shortDescription: "12V ride-on car with music, lights and parent remote.",
    description:
      "A sporty ride-on car that kids can drive on their own or parents can steer with the remote. Comes with working headlights, a music player and a soft-start motor for smooth, safe rides.",
    ageGroup: "2 to 5 years",
    specs: [
      { label: "Battery", value: "12V 7Ah rechargeable" },
      { label: "Speed", value: "3 to 5 km/h" },
      { label: "Max load", value: "30 kg" },
      { label: "Charging time", value: "8 to 10 hours" },
    ],
    features: [
      "Parent remote control",
      "Music and LED lights",
      "Safety seat belt",
    ],
    stock: 14,
    rating: 4.6,
    reviews: 128,
    bestseller: true,
  },
  {
    id: "p2",
    slug: "royal-coupe-ride-on-car-with-remote",
    name: "Royal Coupe Ride-on Car with Remote",
    category: "ride-on-cars",
    price: 12499,
    mrp: 19999,
    emoji: "🚗",
    gradient: "from-mint/25 to-sun/30",
    shortDescription: "Premium coupe with opening doors and leather-look seat.",
    description:
      "A stylish coupe with opening doors, a cushioned leather-look seat and a rear storage box. Two speed settings let kids start slow and go faster as they learn.",
    ageGroup: "3 to 6 years",
    specs: [
      { label: "Battery", value: "12V 10Ah rechargeable" },
      { label: "Speed", value: "3 to 6 km/h" },
      { label: "Max load", value: "35 kg" },
      { label: "Charging time", value: "8 to 10 hours" },
    ],
    features: [
      "Opening doors",
      "Two speed settings",
      "Leather-look cushioned seat",
    ],
    stock: 9,
    rating: 4.7,
    reviews: 64,
    isNew: true,
  },
  {
    id: "p3",
    slug: "police-patrol-ride-on-car",
    name: "Police Patrol Ride-on Car",
    category: "ride-on-cars",
    price: 9999,
    mrp: 15999,
    emoji: "🚓",
    gradient: "from-navy/15 to-brand/20",
    shortDescription: "Police-style ride-on with flashing lights and siren.",
    description:
      "Kids will love patrolling the neighbourhood in this police-style ride-on car with flashing lights, siren sounds and a working horn button on the steering wheel.",
    ageGroup: "3 to 6 years",
    specs: [
      { label: "Battery", value: "12V 7Ah rechargeable" },
      { label: "Speed", value: "3 to 5 km/h" },
      { label: "Max load", value: "30 kg" },
      { label: "Charging time", value: "8 to 10 hours" },
    ],
    features: ["Flashing lights and siren", "Horn button", "Parent remote"],
    stock: 11,
    rating: 4.5,
    reviews: 91,
    bestseller: true,
  },
  {
    id: "p4",
    slug: "sports-racer-24v-ride-on-car",
    name: "Sports Racer 24V Ride-on Car",
    category: "ride-on-cars",
    price: 15999,
    mrp: 24999,
    emoji: "🚘",
    gradient: "from-sun/40 to-brand/30",
    shortDescription: "Powerful 24V racer with dual motors for older kids.",
    description:
      "Our most powerful ride-on car. Dual motors and a 24V battery give extra pull for older kids, while rubber-grip wheels keep the ride steady on gardens and driveways.",
    ageGroup: "4 to 8 years",
    specs: [
      { label: "Battery", value: "24V 7Ah rechargeable" },
      { label: "Speed", value: "4 to 8 km/h" },
      { label: "Max load", value: "40 kg" },
      { label: "Charging time", value: "10 to 12 hours" },
    ],
    features: ["Dual motors", "Rubber-grip wheels", "Bluetooth and USB music"],
    stock: 5,
    rating: 4.8,
    reviews: 47,
  },
  {
    id: "p5",
    slug: "rugged-jeep-12v-electric-ride-on",
    name: "Rugged Jeep 12V Electric Ride-on",
    category: "jeeps",
    price: 13499,
    mrp: 21999,
    emoji: "🚙",
    gradient: "from-mint/25 to-brand/20",
    shortDescription: "Off-road style jeep with strong suspension.",
    description:
      "A tough-looking ride-on jeep with spring suspension, wide wheels and a roll-bar style frame. Great for kids who love adventure in the garden or park.",
    ageGroup: "3 to 7 years",
    specs: [
      { label: "Battery", value: "12V 10Ah rechargeable" },
      { label: "Speed", value: "3 to 6 km/h" },
      { label: "Max load", value: "35 kg" },
      { label: "Charging time", value: "8 to 10 hours" },
    ],
    features: ["Spring suspension", "Wide off-road wheels", "Parent remote"],
    stock: 8,
    rating: 4.6,
    reviews: 83,
    bestseller: true,
  },
  {
    id: "p6",
    slug: "safari-jeep-2-seater-24v",
    name: "Safari Jeep 2-Seater 24V",
    category: "jeeps",
    price: 18999,
    mrp: 29999,
    emoji: "🛻",
    gradient: "from-sun/40 to-mint/25",
    shortDescription: "Two kids can ride together in this big 24V jeep.",
    description:
      "Room for two. This big safari-style jeep has a powerful 24V battery, two seat belts and a sturdy frame, so siblings and friends can ride together.",
    ageGroup: "3 to 8 years",
    specs: [
      { label: "Battery", value: "24V 7Ah rechargeable" },
      { label: "Speed", value: "4 to 7 km/h" },
      { label: "Max load", value: "50 kg" },
      { label: "Seats", value: "2" },
    ],
    features: ["Seats two kids", "Two seat belts", "Bluetooth music"],
    stock: 3,
    rating: 4.7,
    reviews: 32,
    isNew: true,
  },
  {
    id: "p7",
    slug: "foldable-kids-electric-scooter",
    name: "Foldable Kids Electric Scooter",
    category: "scooters",
    price: 5999,
    mrp: 8999,
    emoji: "🛴",
    gradient: "from-brand/25 to-sun/35",
    shortDescription: "Folds in seconds, with LED wheels and a safe speed limit.",
    description:
      "A lightweight electric scooter with a one-click folding frame, adjustable handlebar and LED light-up wheels. The speed limiter keeps rides safe for beginners.",
    ageGroup: "6 to 12 years",
    specs: [
      { label: "Battery", value: "24V lithium-ion" },
      { label: "Top speed", value: "12 km/h" },
      { label: "Max load", value: "50 kg" },
      { label: "Range", value: "Up to 8 km" },
    ],
    features: ["One-click folding", "LED light-up wheels", "Speed limiter"],
    stock: 22,
    rating: 4.4,
    reviews: 156,
    bestseller: true,
  },
  {
    id: "p8",
    slug: "led-light-up-kick-scooter",
    name: "LED Light-up Kick Scooter",
    category: "scooters",
    price: 2499,
    mrp: 3999,
    emoji: "🛴",
    gradient: "from-mint/30 to-sun/30",
    shortDescription: "No battery needed. Wheels glow as kids ride.",
    description:
      "A classic three-wheel kick scooter with glowing LED wheels, a wide deck and a height-adjustable handle that grows with your child.",
    ageGroup: "3 to 8 years",
    specs: [
      { label: "Type", value: "Kick scooter (no battery)" },
      { label: "Wheels", value: "3 LED wheels" },
      { label: "Max load", value: "40 kg" },
      { label: "Handle", value: "Height adjustable" },
    ],
    features: ["Glowing wheels", "Wide stable deck", "Easy to assemble"],
    stock: 40,
    rating: 4.5,
    reviews: 212,
  },
  {
    id: "p9",
    slug: "electric-chopper-bike-6v",
    name: "Electric Chopper Bike 6V",
    category: "bikes",
    price: 4999,
    mrp: 7999,
    emoji: "🏍️",
    gradient: "from-brand/30 to-navy/10",
    shortDescription: "Cool chopper-style bike with support wheels.",
    description:
      "A chopper-style electric bike with removable support wheels, a twist-grip throttle and cool sound effects. A great first motorbike for little riders.",
    ageGroup: "2 to 5 years",
    specs: [
      { label: "Battery", value: "6V 4.5Ah rechargeable" },
      { label: "Speed", value: "2 to 3 km/h" },
      { label: "Max load", value: "25 kg" },
      { label: "Charging time", value: "6 to 8 hours" },
    ],
    features: ["Support wheels", "Sound effects", "Twist-grip throttle"],
    stock: 18,
    rating: 4.3,
    reviews: 98,
    bestseller: true,
  },
  {
    id: "p10",
    slug: "kids-balance-bike",
    name: "Kids Balance Bike",
    category: "bikes",
    price: 3299,
    mrp: 4999,
    emoji: "🚲",
    gradient: "from-sun/40 to-mint/25",
    shortDescription: "Pedal-free bike that teaches balance before cycling.",
    description:
      "A pedal-free bike that helps toddlers learn balance and steering before moving to a pedal cycle. Light frame, soft grips and puncture-free tyres.",
    ageGroup: "2 to 5 years",
    specs: [
      { label: "Frame", value: "Lightweight steel" },
      { label: "Tyres", value: "12 inch, puncture-free" },
      { label: "Max load", value: "30 kg" },
      { label: "Seat", value: "Height adjustable" },
    ],
    features: ["No pedals, no stabilisers", "Puncture-free tyres", "Soft grips"],
    stock: 0,
    rating: 4.6,
    reviews: 74,
    isNew: true,
  },
  {
    id: "p11",
    slug: "battery-operated-tractor-with-trolley",
    name: "Battery Operated Tractor with Trolley",
    category: "toys",
    price: 6499,
    mrp: 9999,
    emoji: "🚜",
    gradient: "from-mint/30 to-brand/20",
    shortDescription: "Ride-on tractor with a trolley kids can load up.",
    description:
      "A ride-on tractor with a detachable trolley. Kids can carry toys, sand or garden treasures while they drive. Strong, chunky wheels handle grass and gravel.",
    ageGroup: "2 to 6 years",
    specs: [
      { label: "Battery", value: "12V 7Ah rechargeable" },
      { label: "Speed", value: "3 to 4 km/h" },
      { label: "Max load", value: "30 kg" },
      { label: "Trolley", value: "Detachable" },
    ],
    features: ["Detachable trolley", "Chunky wheels", "Music and horn"],
    stock: 10,
    rating: 4.5,
    reviews: 41,
  },
  {
    id: "p12",
    slug: "rc-helicopter-with-led-lights",
    name: "RC Helicopter with LED Lights",
    category: "toys",
    price: 1499,
    mrp: 2499,
    emoji: "🚁",
    gradient: "from-sun/35 to-brand/25",
    shortDescription: "Rechargeable remote control helicopter with lights.",
    description:
      "An easy-to-fly remote control helicopter with LED lights, a built-in gyroscope for stable flight and a USB rechargeable battery. Great for indoor play.",
    ageGroup: "8 years and above",
    specs: [
      { label: "Battery", value: "USB rechargeable" },
      { label: "Flight time", value: "8 to 10 minutes" },
      { label: "Control range", value: "Up to 30 metres" },
      { label: "Channels", value: "3.5" },
    ],
    features: ["Built-in gyroscope", "LED lights", "USB charging"],
    stock: 35,
    rating: 4.2,
    reviews: 189,
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.isNew);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}