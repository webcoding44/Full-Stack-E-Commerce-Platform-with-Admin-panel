import type { Product, ProductOption, Spec } from "@/types";
import { slugify } from "@/lib/utils";
import { categories } from "./categories";
import { imagePools, pexels } from "./media";

/* ------------------------- option builders ------------------------- */

const colors = (...list: Array<[string, string]>): ProductOption => ({
  id: "color",
  label: "Color",
  type: "swatch",
  values: list.map(([label, swatch]) => ({ value: slugify(label), label, swatch })),
});

const sizes = (list: string[], unavailable: string[] = []): ProductOption => ({
  id: "size",
  label: "Size",
  type: "button",
  values: list.map((s) => ({ value: s.toLowerCase(), label: s, unavailable: unavailable.includes(s) })),
});

const choice = (id: string, label: string, ...list: Array<[string, number?]>): ProductOption => ({
  id,
  label,
  type: "button",
  values: list.map(([l, delta]) => ({ value: slugify(l), label: l, priceDelta: delta })),
});

const CLOTHING = ["XS", "S", "M", "L", "XL"];
const SHOE_SIZES = ["7", "8", "9", "10", "11", "12"];

/* --------------------------- seed definition --------------------------- */

interface Seed {
  name: string;
  brand: string;
  cat: string;
  price: number;
  was?: number;
  rating: number;
  reviews: number;
  stock: number;
  sold: number;
  age: number;
  img: number;
  tagline: string;
  desc: string;
  features: [string, string, string];
  attrs: Record<string, string>;
  options?: ProductOption[];
  specs?: Spec[];
  tags?: string[];
  feat?: boolean;
}

const NOW = Date.now();
const daysAgo = (days: number) => new Date(NOW - days * 86_400_000).toISOString();

function build(seeds: Seed[]): Product[] {
  const counters: Record<string, number> = {};
  return seeds.map((s) => {
    const pool = imagePools[s.cat];
    const category = categories.find((c) => c.slug === s.cat);
    if (!category) throw new Error(`Unknown category: ${s.cat}`);
    counters[s.cat] = (counters[s.cat] ?? 0) + 1;
    const slug = slugify(s.name);
    const attributeSpecs: Spec[] = category.attributes
      .filter((a) => s.attrs[a.key])
      .map((a) => ({ label: a.label, value: s.attrs[a.key] }));

    return {
      id: `p-${slug}`,
      slug,
      sku: `${s.brand.slice(0, 3).toUpperCase()}-${s.cat.slice(0, 3).toUpperCase()}-${String(1000 + counters[s.cat] * 7)}`,
      name: s.name,
      brandId: s.brand,
      categorySlug: s.cat,
      tagline: s.tagline,
      description: s.desc,
      features: s.features,
      price: s.price,
      compareAtPrice: s.was,
      images: [0, 1, 2].map((offset) => pexels(pool[(s.img + offset) % pool.length], 1200)),
      rating: s.rating,
      reviewCount: s.reviews,
      stock: s.stock,
      soldCount: s.sold,
      createdAt: daysAgo(s.age),
      isFeatured: s.feat,
      tags: s.tags ?? [],
      options: s.options ?? [],
      attributes: s.attrs,
      specs: [...attributeSpecs, ...(s.specs ?? [])],
    } satisfies Product;
  });
}

/* ------------------------------ catalogue ------------------------------ */

export const products: Product[] = build([
  /* Electronics */
  {
    name: "Aether Studio ANC Wireless Headphones", brand: "aether", cat: "electronics", price: 279, was: 349, rating: 4.8, reviews: 2140, stock: 64, sold: 5200, age: 9, img: 0, feat: true, tags: ["wfh"],
    tagline: "Adaptive noise cancelling with 40-hour battery",
    desc: "Studio-tuned 40mm drivers, adaptive noise cancelling and plush memory-foam cushions make long listening sessions effortless. Multipoint Bluetooth switches between your laptop and phone automatically.",
    features: ["Adaptive ANC with transparency mode", "40-hour battery, 5-minute fast charge for 4 hours", "Multipoint Bluetooth 5.3 with spatial audio"],
    attrs: { type: "Over-ear", connectivity: "Bluetooth 5.3", noise: "Active noise cancelling" },
    options: [colors(["Graphite", "#1f1d28"], ["Cloud", "#e9e7ee"], ["Violet", "#6628f2"])],
    specs: [{ label: "Battery life", value: "Up to 40 hours" }, { label: "Weight", value: "254 g" }, { label: "Drivers", value: "40 mm dynamic" }],
  },
  {
    name: "Solace Calm Pro Over-Ear Headphones", brand: "solace", cat: "electronics", price: 199, was: 249, rating: 4.6, reviews: 980, stock: 38, sold: 2100, age: 40, img: 4, tags: ["wfh"],
    tagline: "Quiet comfort for travel and focus",
    desc: "Lightweight, foldable and finished with a protective carry pouch, Calm Pro delivers confident noise control and balanced sound for flights, commutes and open offices.",
    features: ["Hybrid ANC blocks up to 35 dB", "30-hour battery with USB-C charging", "Foldable design with travel pouch included"],
    attrs: { type: "Over-ear", connectivity: "Bluetooth 5.2", noise: "Active noise cancelling" },
    options: [colors(["Pearl", "#f1efe9"], ["Onyx", "#16151c"])],
    specs: [{ label: "Battery life", value: "Up to 30 hours" }, { label: "Weight", value: "238 g" }],
  },
  {
    name: "Nordwave Pulse On-Ear Headphones", brand: "nordwave", cat: "electronics", price: 129, was: 159, rating: 4.4, reviews: 612, stock: 22, sold: 1400, age: 21, img: 1,
    tagline: "Punchy bass in a compact on-ear design",
    desc: "Pulse brings bold, energetic sound and a durable build at an approachable price. Soft protein-leather ear pads and a flexible headband keep it comfortable all day.",
    features: ["Tuned bass response with 40mm drivers", "28-hour wireless playback", "Built-in microphone for clear calls"],
    attrs: { type: "On-ear", connectivity: "Bluetooth 5.1", noise: "Passive isolation" },
    options: [colors(["Crimson", "#c2263f"], ["Slate", "#3a3846"])],
    specs: [{ label: "Battery life", value: "Up to 28 hours" }, { label: "Weight", value: "210 g" }],
  },
  {
    name: "Aether Air Lite Wireless Headphones", brand: "aether", cat: "electronics", price: 149, rating: 4.5, reviews: 455, stock: 0, sold: 890, age: 14, img: 2,
    tagline: "Featherweight sound in white",
    desc: "At just 190 grams, Air Lite is the headphone you forget you're wearing — with crisp highs, warm lows and a clean, minimal look that suits any desk or commute.",
    features: ["Ultra-light 190 g build", "35-hour battery life", "Dual-device Bluetooth pairing"],
    attrs: { type: "Over-ear", connectivity: "Bluetooth 5.3", noise: "Passive isolation" },
    options: [colors(["Cloud", "#ecebf0"], ["Sky", "#bcd2ff"])],
    specs: [{ label: "Battery life", value: "Up to 35 hours" }, { label: "Weight", value: "190 g" }],
  },

  /* Laptops */
  {
    name: "Vertex Slate 14 Ultrabook", brand: "vertex", cat: "laptops", price: 1199, was: 1349, rating: 4.7, reviews: 1320, stock: 31, sold: 2600, age: 25, img: 0, feat: true, tags: ["wfh"],
    tagline: "Ultra-thin 14-inch with all-day battery",
    desc: "Just 1.2 kg with a bright 2.8K OLED display, Slate 14 is built for people who work everywhere. A vapour-cooled chassis keeps it silent under load.",
    features: ["2.8K OLED display, 120 Hz", "Up to 18 hours of battery life", "Thunderbolt 4, Wi-Fi 7 and a 1080p webcam"],
    attrs: { screen: '14"', ram: "16GB", processor: "Octa-core 3.4 GHz" },
    options: [colors(["Graphite", "#2a2833"], ["Silver", "#d4d3dc"]), choice("storage", "Storage", ["512GB"], ["1TB", 200], ["2TB", 450])],
    specs: [{ label: "Weight", value: "1.2 kg" }, { label: "Battery", value: "Up to 18 hours" }, { label: "Ports", value: "2× Thunderbolt 4, HDMI 2.1, USB-A" }],
  },
  {
    name: "Vertex Forge 16 Creator Laptop", brand: "vertex", cat: "laptops", price: 1899, rating: 4.8, reviews: 740, stock: 14, sold: 980, age: 18, img: 1, feat: true, tags: ["wfh"],
    tagline: "16-inch colour-accurate powerhouse",
    desc: "A factory-calibrated 16-inch mini-LED display and a dedicated creator GPU turn Forge 16 into a portable studio for editing, 3D and design.",
    features: ["Mini-LED display, 100% DCI-P3, Delta E < 1", "Dedicated 12GB creator GPU", "Full-size SD card reader and keyboard numpad"],
    attrs: { screen: '16"', ram: "32GB", processor: "14-core 4.8 GHz" },
    options: [choice("storage", "Storage", ["1TB"], ["2TB", 300])],
    specs: [{ label: "Weight", value: "1.9 kg" }, { label: "Battery", value: "Up to 12 hours" }],
  },
  {
    name: "Nordwave Air 13 Notebook", brand: "nordwave", cat: "laptops", price: 849, was: 949, rating: 4.3, reviews: 520, stock: 47, sold: 1700, age: 60, img: 3, tags: ["wfh"],
    tagline: "Everyday notebook, remarkably light",
    desc: "Air 13 covers the essentials beautifully — a crisp 13.3-inch display, a quiet fanless design and two days of typical battery life for study and light work.",
    features: ["Fanless, silent operation", "Up to 16 hours of battery", "Fast charging: 50% in 30 minutes"],
    attrs: { screen: '13"', ram: "8GB", processor: "Octa-core 3.0 GHz" },
    options: [colors(["Silver", "#d4d3dc"], ["Midnight", "#1f2230"])],
    specs: [{ label: "Weight", value: "1.1 kg" }, { label: "Storage", value: "256GB SSD" }],
  },
  {
    name: "Pixelcore Titan 17 Gaming Laptop", brand: "pixelcore", cat: "laptops", price: 1599, was: 1799, rating: 4.6, reviews: 860, stock: 9, sold: 1350, age: 11, img: 5, tags: ["gaming"],
    tagline: "240 Hz speed with desktop-class graphics",
    desc: "Titan 17 pairs a 240 Hz QHD display with a high-wattage GPU and a triple-fan cooling system, so frame rates stay high through the longest sessions.",
    features: ["17.3-inch QHD, 240 Hz, 3 ms response", "Triple-fan vapour chamber cooling", "Per-key RGB mechanical keyboard"],
    attrs: { screen: '17"', ram: "32GB", processor: "16-core 5.1 GHz" },
    options: [choice("storage", "Storage", ["1TB"], ["2TB", 250])],
    specs: [{ label: "Weight", value: "2.6 kg" }, { label: "GPU", value: "12GB dedicated" }],
  },

  /* Smartphones */
  {
    name: "Aether X1 Pro 5G Smartphone", brand: "aether", cat: "smartphones", price: 899, was: 999, rating: 4.7, reviews: 3284, stock: 52, sold: 6100, age: 7, img: 0, feat: true,
    tagline: '6.7" LTPO display · 200 MP camera',
    desc: "X1 Pro combines a 200 MP camera system, a 120 Hz adaptive display and a two-day battery in a precision titanium frame. Wi-Fi 7 and 5G keep you connected everywhere.",
    features: ["200 MP main camera with 5× optical zoom", "5,000 mAh battery with 80 W fast charging", "Titanium frame, IP68 water resistance"],
    attrs: { screen: '6.7"', network: "5G", camera: "200 MP" },
    options: [colors(["Midnight", "#16151c"], ["Glacier", "#cfe0f5"], ["Violet", "#6628f2"]), choice("storage", "Storage", ["128GB"], ["256GB", 100], ["512GB", 250])],
    specs: [{ label: "Battery", value: "5,000 mAh" }, { label: "Chipset", value: "Aether A3 (3 nm)" }, { label: "Weight", value: "199 g" }],
  },
  {
    name: "Kairo Nova 12 5G", brand: "kairo", cat: "smartphones", price: 599, was: 699, rating: 4.5, reviews: 1980, stock: 76, sold: 4300, age: 33, img: 1,
    tagline: "Flagship feel at a smarter price",
    desc: "Nova 12 delivers a vivid AMOLED display, a clean software experience and a pro-grade 108 MP camera without the flagship price.",
    features: ["6.5-inch 120 Hz AMOLED", "108 MP camera with night mode", "67 W fast charging, full in 45 minutes"],
    attrs: { screen: '6.5"', network: "5G", camera: "108 MP" },
    options: [colors(["Ocean", "#2a5bd7"], ["Charcoal", "#2b2a33"]), choice("storage", "Storage", ["128GB"], ["256GB", 80])],
    specs: [{ label: "Battery", value: "5,000 mAh" }, { label: "Weight", value: "188 g" }],
  },
  {
    name: "Kairo Lite A5 Smartphone", brand: "kairo", cat: "smartphones", price: 249, rating: 4.2, reviews: 2210, stock: 120, sold: 7400, age: 90, img: 2,
    tagline: "Dependable essentials, two-day battery",
    desc: "Lite A5 keeps things simple — a big bright display, a battery that lasts two days and a reliable camera for everyday memories.",
    features: ["6.6-inch 90 Hz display", "Two-day 5,000 mAh battery", "Expandable storage up to 1TB"],
    attrs: { screen: '6.6"', network: "4G", camera: "50 MP" },
    options: [colors(["Sky Blue", "#7fb4ff"], ["Graphite", "#32313b"])],
    specs: [{ label: "Storage", value: "128GB" }, { label: "Weight", value: "195 g" }],
  },
  {
    name: "Nordwave One Compact 5G", brand: "nordwave", cat: "smartphones", price: 449, was: 499, rating: 4.4, reviews: 640, stock: 4, sold: 920, age: 20, img: 3, feat: true,
    tagline: "Pocketable power with a pro camera",
    desc: "One Compact proves small can still be mighty — a 6.1-inch display, flagship processor and stabilised dual cameras in a one-hand-friendly body.",
    features: ["Compact 6.1-inch OLED, 144 g", "Dual 50 MP stabilised cameras", "Wireless charging and eSIM support"],
    attrs: { screen: '6.1"', network: "5G", camera: "50 MP" },
    options: [colors(["Mint", "#a8dcc8"], ["Black", "#17161d"]), choice("storage", "Storage", ["128GB"], ["256GB", 70])],
    specs: [{ label: "Weight", value: "144 g" }, { label: "Battery", value: "4,100 mAh" }],
  },

  /* Fashion */
  {
    name: "Atelier Nord Heritage Denim Jacket", brand: "atelier-nord", cat: "fashion", price: 129, rating: 4.6, reviews: 842, stock: 58, sold: 2300, age: 12, img: 1, feat: true,
    tagline: "Rigid selvedge denim that ages beautifully",
    desc: "Cut from 12 oz Japanese selvedge cotton, the Heritage jacket has a classic trucker silhouette, copper hardware and a structured fit that softens with every wear.",
    features: ["12 oz selvedge cotton denim", "Copper-finish buttons and rivets", "Two chest pockets and two hand pockets"],
    attrs: { gender: "Unisex", material: "Cotton denim", fit: "Regular" },
    options: [colors(["Indigo", "#2b3a67"], ["Washed Black", "#2f2f35"]), sizes(CLOTHING, ["XS"])],
    specs: [{ label: "Care", value: "Machine wash cold, hang dry" }, { label: "Origin", value: "Designed in Copenhagen" }],
  },
  {
    name: "Atelier Nord Leather Biker Jacket", brand: "atelier-nord", cat: "fashion", price: 349, was: 449, rating: 4.8, reviews: 391, stock: 17, sold: 760, age: 30, img: 2, feat: true,
    tagline: "Full-grain lambskin with a lived-in finish",
    desc: "A modern take on the biker classic in buttery full-grain lambskin, finished with a satin lining and brushed-metal zips.",
    features: ["Full-grain lambskin leather", "YKK brushed-metal zips", "Quilted satin lining with inner pocket"],
    attrs: { gender: "Men", material: "Leather", fit: "Slim" },
    options: [colors(["Black", "#141318"], ["Cognac", "#8a4b25"]), sizes(["S", "M", "L", "XL"], ["XL"])],
    specs: [{ label: "Care", value: "Professional leather clean only" }],
  },
  {
    name: "Atelier Nord Wool-Blend Overcoat", brand: "atelier-nord", cat: "fashion", price: 289, rating: 4.5, reviews: 276, stock: 26, sold: 540, age: 48, img: 3,
    tagline: "Refined warmth in a tailored cut",
    desc: "Woven from a 70% wool blend, this overcoat balances elegant tailoring with serious warmth — an investment piece for every winter.",
    features: ["70% wool, 30% recycled polyamide", "Fully lined with hidden interior pocket", "Notch lapel and single-breasted closure"],
    attrs: { gender: "Women", material: "Wool blend", fit: "Relaxed" },
    options: [colors(["Camel", "#b98b5a"], ["Charcoal", "#35343c"]), sizes(CLOTHING)],
    specs: [{ label: "Care", value: "Dry clean only" }],
  },
  {
    name: "Fieldmark Utility Field Jacket", brand: "fieldmark", cat: "fashion", price: 159, was: 199, rating: 4.4, reviews: 518, stock: 40, sold: 1250, age: 70, img: 5,
    tagline: "Military-inspired, weather-ready",
    desc: "Washed cotton canvas, four utility pockets and a storm placket make the Field Jacket the layer you'll reach for from spring through autumn.",
    features: ["Washed cotton canvas, water-repellent finish", "Four-pocket utility design", "Adjustable drawcord waist"],
    attrs: { gender: "Men", material: "Cotton canvas", fit: "Regular" },
    options: [colors(["Olive", "#59603f"], ["Sand", "#c9b68f"]), sizes(CLOTHING)],
    specs: [{ label: "Care", value: "Machine wash cold" }],
  },

  /* Shoes */
  {
    name: "Stride Aero Runner Knit", brand: "stride", cat: "shoes", price: 139, was: 169, rating: 4.7, reviews: 1604, stock: 90, sold: 3900, age: 10, img: 0, feat: true,
    tagline: "Responsive foam for daily miles",
    desc: "Engineered knit upper, a rocker geometry and a responsive nitrogen-infused midsole make Aero Runner your go-to for training and long easy runs.",
    features: ["Breathable engineered-knit upper", "Nitrogen-infused responsive midsole", "Durable carbon-rubber outsole"],
    attrs: { gender: "Unisex", type: "Running", material: "Knit textile" },
    options: [colors(["Stone", "#a8a7ae"], ["Volt", "#cbf43e"]), sizes(SHOE_SIZES, ["12"])],
    specs: [{ label: "Drop", value: "8 mm" }, { label: "Weight", value: "255 g (size 9)" }],
  },
  {
    name: "Stride Court Classic White Sneakers", brand: "stride", cat: "shoes", price: 109, rating: 4.6, reviews: 2290, stock: 130, sold: 6800, age: 120, img: 1,
    tagline: "The minimalist white sneaker, perfected",
    desc: "Premium full-grain leather, a clean cupsole and a cushioned insole — Court Classic goes with everything and gets better with wear.",
    features: ["Full-grain leather upper", "Cushioned memory-foam insole", "Stitched cupsole for durability"],
    attrs: { gender: "Unisex", type: "Lifestyle", material: "Leather" },
    options: [colors(["Triple White", "#f7f7f7"], ["White / Black", "#222"]), sizes(SHOE_SIZES)],
    specs: [{ label: "Care", value: "Wipe clean with damp cloth" }],
  },
  {
    name: "Stride Skyline High-Top Sneakers", brand: "stride", cat: "shoes", price: 129, rating: 4.3, reviews: 433, stock: 34, sold: 870, age: 26, img: 3,
    tagline: "High-top heritage, modern comfort",
    desc: "A canvas high-top with a vulcanised sole, padded collar and bold contrast stitching. Street-ready from day one.",
    features: ["Heavyweight canvas upper", "Padded ankle collar", "Vulcanised rubber sole"],
    attrs: { gender: "Men", type: "Lifestyle", material: "Canvas" },
    options: [colors(["Black", "#17161d"], ["Natural", "#e3d9c5"]), sizes(SHOE_SIZES)],
    specs: [{ label: "Care", value: "Spot clean" }],
  },
  {
    name: "Stride Gradient Street Sneakers", brand: "stride", cat: "shoes", price: 119, was: 149, rating: 4.5, reviews: 365, stock: 21, sold: 690, age: 16, img: 5, feat: true,
    tagline: "Bold gradient colourway for everyday wear",
    desc: "Eye-catching gradient panels, a chunky outsole and a pillowy collar give these street sneakers serious personality.",
    features: ["Gradient synthetic-suede upper", "Chunky cushioned platform sole", "Pull-tab and padded tongue"],
    attrs: { gender: "Women", type: "Lifestyle", material: "Suede blend" },
    options: [colors(["Blush", "#f0b6c9"], ["Lilac", "#b9a2f2"]), sizes(["6", "7", "8", "9", "10"], ["6"])],
    specs: [{ label: "Care", value: "Spot clean" }],
  },

  /* Watches */
  {
    name: "Chronos Meridian Automatic Steel Watch", brand: "chronos", cat: "watches", price: 449, was: 549, rating: 4.8, reviews: 612, stock: 19, sold: 1100, age: 35, img: 0, feat: true,
    tagline: "Swiss-movement automatic with sapphire glass",
    desc: "Meridian features a self-winding automatic movement, a scratch-proof sapphire crystal and a brushed steel bracelet with a micro-adjust clasp.",
    features: ["Self-winding automatic movement, 42-hour reserve", "Sapphire crystal, exhibition caseback", "Micro-adjust steel bracelet"],
    attrs: { type: "Analog", strap: "Steel bracelet", water: "100 m" },
    specs: [{ label: "Case diameter", value: "40 mm" }, { label: "Warranty", value: "5 years" }],
  },
  {
    name: "Chronos Obsidian Chronograph", brand: "chronos", cat: "watches", price: 329, rating: 4.6, reviews: 388, stock: 28, sold: 640, age: 52, img: 1,
    tagline: "Matte-black chronograph with tachymeter",
    desc: "A stealth-finish chronograph with three sub-dials, luminous hands and a tachymeter bezel for a bold, technical look.",
    features: ["Japanese quartz chronograph movement", "Super-LumiNova hands and indices", "Italian leather strap"],
    attrs: { type: "Analog", strap: "Leather", water: "50 m" },
    options: [colors(["Black", "#18171d"], ["Slate", "#4a4a56"])],
    specs: [{ label: "Case diameter", value: "43 mm" }],
  },
  {
    name: "Aether Pulse Smartwatch 2", brand: "aether", cat: "watches", price: 249, was: 299, rating: 4.5, reviews: 1730, stock: 72, sold: 4100, age: 15, img: 3, tags: ["smart"],
    tagline: "Health tracking with a 7-day battery",
    desc: "Pulse 2 tracks heart rate, sleep, SpO₂ and 60+ workouts on a bright AMOLED display, with built-in GPS and a week-long battery.",
    features: ["1.43-inch AMOLED always-on display", "Built-in GPS and 24/7 health monitoring", "7-day battery life, 5 ATM water resistance"],
    attrs: { type: "Smartwatch", strap: "Silicone", water: "50 m" },
    options: [colors(["Midnight", "#17161d"], ["Lavender", "#b7a2f5"], ["Sand", "#d8c9ac"])],
    specs: [{ label: "Case diameter", value: "44 mm" }, { label: "Battery", value: "Up to 7 days" }],
  },
  {
    name: "Chronos Aurum Gold Dress Watch", brand: "chronos", cat: "watches", price: 599, was: 699, rating: 4.9, reviews: 154, stock: 7, sold: 280, age: 60, img: 2,
    tagline: "Gold-tone elegance for formal occasions",
    desc: "Slim 8 mm case, champagne dial and a gold-tone bracelet. Aurum is the finishing touch for black-tie evenings and milestone celebrations.",
    features: ["Slim 8 mm case in 18k gold PVD", "Sunray champagne dial", "Presented in a walnut gift box"],
    attrs: { type: "Analog", strap: "Steel bracelet", water: "30 m" },
    specs: [{ label: "Case diameter", value: "38 mm" }, { label: "Warranty", value: "5 years" }],
  },

  /* Home & living */
  {
    name: "Haven Sculpted Ceramic Vase Set", brand: "haven", cat: "home-living", price: 69, rating: 4.7, reviews: 318, stock: 55, sold: 1500, age: 8, img: 0,
    tagline: "Three hand-glazed vases in soft neutrals",
    desc: "A trio of sculpted ceramic vases in complementary heights, each glazed by hand so no two are identical. Perfect for dried stems or on their own.",
    features: ["Set of three, 15–28 cm tall", "Hand-glazed stoneware", "Waterproof interior"],
    attrs: { room: "Living room", material: "Ceramic", style: "Modern" },
    options: [colors(["Oat", "#e5d9c6"], ["Charcoal", "#44424b"])],
    specs: [{ label: "Dimensions", value: "15 / 21 / 28 cm tall" }],
  },
  {
    name: "Haven Ornamental Grass & Matte Vase", brand: "haven", cat: "home-living", price: 49, rating: 4.4, reviews: 204, stock: 80, sold: 980, age: 22, img: 1,
    tagline: "Dried ornamental grass in a matte vase",
    desc: "Naturally dried grasses arranged in a matte stoneware vase bring a calm, sculptural touch to shelves, consoles and windowsills.",
    features: ["Naturally preserved stems", "Matte stoneware vase", "No watering or maintenance"],
    attrs: { room: "Living room", material: "Stoneware", style: "Minimal" },
    specs: [{ label: "Height", value: "55 cm" }],
  },
  {
    name: "Hearth Arc Table Lamp", brand: "hearth", cat: "home-living", price: 89, was: 119, rating: 4.6, reviews: 441, stock: 33, sold: 1300, age: 28, img: 2, tags: ["smart", "wfh"],
    tagline: "Dimmable LED lamp with warm-to-cool light",
    desc: "A sculptural arc lamp with touch dimming and three colour temperatures, from a warm reading glow to bright task light.",
    features: ["Touch dimming, 3 colour temperatures", "Energy-efficient LED, 25,000 hours", "Wireless charging pad in the base"],
    attrs: { room: "Office", material: "Metal", style: "Contemporary" },
    options: [colors(["Brass", "#b9975b"], ["Black", "#1c1b22"])],
    specs: [{ label: "Power", value: "12 W LED" }, { label: "Height", value: "46 cm" }],
  },
  {
    name: "Haven Oval Wall Mirror", brand: "haven", cat: "home-living", price: 129, was: 159, rating: 4.5, reviews: 187, stock: 15, sold: 420, age: 45, img: 3,
    tagline: "Slim-framed mirror with a vintage silhouette",
    desc: "A softly curved oval mirror with a slim metal frame, adding light and depth to hallways, bedrooms and dressing areas.",
    features: ["Beveled mirror glass", "Powder-coated metal frame", "Includes wall-mount hardware"],
    attrs: { room: "Bedroom", material: "Metal & glass", style: "Vintage" },
    specs: [{ label: "Dimensions", value: "60 × 90 cm" }],
  },

  /* Furniture */
  {
    name: "Oakline Velvet Lounge Armchair", brand: "oakline", cat: "furniture", price: 459, was: 549, rating: 4.7, reviews: 523, stock: 18, sold: 880, age: 13, img: 0, feat: true, tags: ["wfh"],
    tagline: "Deep-seat velvet armchair with solid-oak legs",
    desc: "A generous deep seat, high-resilience foam and performance velvet that resists stains. Solid-oak legs keep the frame light and elegant.",
    features: ["Stain-resistant performance velvet", "High-resilience foam cushions", "Solid oak legs, 5-year frame warranty"],
    attrs: { room: "Living room", material: "Velvet", assembly: "Legs to attach" },
    options: [colors(["Forest", "#2f5a44"], ["Mocha", "#7a5a46"], ["Slate", "#4a4d5c"])],
    specs: [{ label: "Dimensions", value: "78 × 82 × 80 cm" }, { label: "Weight capacity", value: "150 kg" }],
  },
  {
    name: "Oakline Lowen 3-Seater Sofa", brand: "oakline", cat: "furniture", price: 1199, was: 1399, rating: 4.8, reviews: 246, stock: 6, sold: 310, age: 24, img: 1,
    tagline: "Modular-feel sofa with reversible cushions",
    desc: "Lowen's kiln-dried hardwood frame, feather-wrapped seat cushions and tight-weave upholstery make it as durable as it is comfortable.",
    features: ["Kiln-dried hardwood frame", "Feather-wrapped foam seat cushions", "Removable, washable cushion covers"],
    attrs: { room: "Living room", material: "Woven fabric", assembly: "Legs to attach" },
    options: [colors(["Stone", "#c8c3b8"], ["Graphite", "#3d3d47"])],
    specs: [{ label: "Dimensions", value: "218 × 92 × 84 cm" }, { label: "Weight capacity", value: "300 kg" }],
  },
  {
    name: "Oakline Mid-Century Armchair", brand: "oakline", cat: "furniture", price: 799, rating: 4.6, reviews: 142, stock: 11, sold: 260, age: 55, img: 4,
    tagline: "Walnut-framed lounge chair, bold silhouette",
    desc: "Inspired by 1950s design, this lounge chair has a curved walnut frame, a cushioned seat and a sculpted back for upright comfort.",
    features: ["Solid walnut frame", "Pocket-sprung seat cushion", "Hand-finished joinery"],
    attrs: { room: "Living room", material: "Leather", assembly: "Pre-assembled" },
    options: [colors(["Tan", "#9a6a3f"], ["Black", "#1b1a20"])],
    specs: [{ label: "Dimensions", value: "70 × 78 × 82 cm" }],
  },
  {
    name: "Oakline Dressing Table with Pouf", brand: "oakline", cat: "furniture", price: 389, was: 449, rating: 4.4, reviews: 98, stock: 12, sold: 190, age: 80, img: 1,
    tagline: "Compact vanity with a matching upholstered pouf",
    desc: "A space-saving dressing table with a drawer for essentials, brass-finish handles and an upholstered pouf that tucks neatly underneath.",
    features: ["Soft-close storage drawer", "Matching pouf included", "Brass-finish hardware"],
    attrs: { room: "Bedroom", material: "Engineered wood", assembly: "Assembly required" },
    specs: [{ label: "Dimensions", value: "100 × 45 × 76 cm" }],
  },

  /* Beauty */
  {
    name: "Lumina Radiance BB Cream SPF 30", brand: "lumina", cat: "beauty", price: 28, rating: 4.5, reviews: 1204, stock: 150, sold: 4800, age: 18, img: 1,
    tagline: "Lightweight coverage with daily sun protection",
    desc: "A breathable, skin-perfecting BB cream with niacinamide and SPF 30 that evens tone and leaves a natural, dewy finish.",
    features: ["Niacinamide for visible tone-evening", "Broad-spectrum SPF 30", "Dermatologist tested, fragrance-free"],
    attrs: { type: "Makeup", skin: "All skin types", vegan: "Yes" },
    options: [choice("shade", "Shade", ["Light"], ["Medium"], ["Tan"], ["Deep"])],
    specs: [{ label: "Size", value: "40 ml" }],
  },
  {
    name: "Lumina Gentle Foaming Cleanser Duo", brand: "lumina", cat: "beauty", price: 34, was: 42, rating: 4.7, reviews: 2012, stock: 95, sold: 5600, age: 40, img: 2,
    tagline: "Two soap-free cleansers for every routine",
    desc: "A soap-free, pH-balanced foaming cleanser that removes impurities without stripping — now in a convenient duo pack with pump bottles.",
    features: ["Soap-free, pH-balanced formula", "Ceramides and glycerin for hydration", "Duo pack — 2 × 150 ml with pumps"],
    attrs: { type: "Skincare", skin: "Dry & sensitive", vegan: "Yes" },
    specs: [{ label: "Size", value: "2 × 150 ml" }],
  },
  {
    name: "Lumina Studio Makeup Palette", brand: "lumina", cat: "beauty", price: 46, rating: 4.6, reviews: 765, stock: 62, sold: 1900, age: 6, img: 3, feat: true,
    tagline: "Eighteen blendable shades, matte to shimmer",
    desc: "A versatile palette of highly pigmented matte and shimmer shades for everyday looks and bold evenings, with a mirror and dual-ended brush.",
    features: ["18 long-wear pigmented shades", "Blendable, crease-resistant formula", "Mirror and dual-ended brush included"],
    attrs: { type: "Makeup", skin: "All skin types", vegan: "No" },
    specs: [{ label: "Net weight", value: "22 g" }],
  },
  {
    name: "Lumina Glow Essentials Skincare Set", brand: "lumina", cat: "beauty", price: 79, was: 99, rating: 4.8, reviews: 934, stock: 44, sold: 2700, age: 5, img: 0,
    tagline: "Cleanse, hydrate and protect in four steps",
    desc: "A four-piece routine of cleanser, toner, hydrating serum and moisturiser with hyaluronic acid and vitamin C, gift-boxed for easy gifting.",
    features: ["Four full-size essentials", "Hyaluronic acid and vitamin C", "Gift-ready recyclable packaging"],
    attrs: { type: "Skincare", skin: "Normal & combination", vegan: "Yes" },
    specs: [{ label: "Contents", value: "Cleanser, toner, serum, moisturiser" }],
  },

  /* Sports */
  {
    name: "Trailforge Summit 55L Hiking Backpack", brand: "trailforge", cat: "sports", price: 189, was: 229, rating: 4.7, reviews: 604, stock: 36, sold: 1100, age: 17, img: 0, feat: true, tags: ["outdoor"],
    tagline: "Ventilated 55-litre pack for multi-day treks",
    desc: "Summit 55 features an adjustable torso system, a ventilated back panel and a rain cover to keep you comfortable on long approaches.",
    features: ["Adjustable torso length, padded hip belt", "Ventilated back panel", "Integrated rain cover and hydration sleeve"],
    attrs: { activity: "Hiking", season: "All season", material: "Ripstop nylon" },
    options: [colors(["Red / Grey", "#c1362f"], ["Forest", "#2f5a44"]), sizes(["S/M", "M/L"])],
    specs: [{ label: "Capacity", value: "55 litres" }, { label: "Weight", value: "1.9 kg" }],
  },
  {
    name: "Trailforge Ridge 30L Daypack", brand: "trailforge", cat: "sports", price: 99, rating: 4.5, reviews: 712, stock: 70, sold: 2300, age: 50, img: 1, tags: ["outdoor"],
    tagline: "Light, organised daypack for every trail",
    desc: "A 30-litre daypack with quick-access pockets, stretch side holders and a padded laptop sleeve that works for trails and the commute alike.",
    features: ["Quick-access hip and lid pockets", "Padded 15-inch laptop sleeve", "Reflective safety details"],
    attrs: { activity: "Hiking", season: "All season", material: "Recycled polyester" },
    options: [colors(["Olive", "#59603f"], ["Navy", "#26324f"])],
    specs: [{ label: "Capacity", value: "30 litres" }],
  },
  {
    name: "Trailforge Alpine Trekking Pole Set", brand: "trailforge", cat: "sports", price: 79, was: 99, rating: 4.6, reviews: 383, stock: 48, sold: 940, age: 66, img: 4, tags: ["outdoor"],
    tagline: "Carbon poles with cork grips, 210 g each",
    desc: "Strong, ultralight carbon shafts, natural cork grips and quick-lock adjustment. Packs down small for travel and day hikes.",
    features: ["Carbon fibre shafts, 210 g per pole", "Natural cork grips with wrist straps", "Quick-lock adjustable height"],
    attrs: { activity: "Trekking", season: "Spring / Summer", material: "Carbon fibre" },
    specs: [{ label: "Length", value: "100–135 cm" }],
  },
  {
    name: "Trailforge Glacier Winter Shell Jacket", brand: "trailforge", cat: "sports", price: 249, rating: 4.7, reviews: 262, stock: 24, sold: 560, age: 4, img: 2, tags: ["outdoor"],
    tagline: "Waterproof, breathable and fully seam-sealed",
    desc: "A three-layer shell with fully taped seams, a helmet-compatible hood and pit zips for ventilation. Built for alpine weather.",
    features: ["3-layer waterproof breathable fabric", "Helmet-compatible adjustable hood", "Pit zips and napoleon pocket"],
    attrs: { activity: "Mountaineering", season: "Winter", material: "3-layer laminate" },
    options: [colors(["Glacier Blue", "#3a6fb5"], ["Black", "#17161d"]), sizes(CLOTHING)],
    specs: [{ label: "Waterproof rating", value: "20,000 mm" }],
  },

  /* Gaming */
  {
    name: "Pixelcore Phantom Wireless Controller", brand: "pixelcore", cat: "gaming", price: 69, rating: 4.7, reviews: 1830, stock: 85, sold: 4600, age: 19, img: 0, feat: true, tags: ["gaming"],
    tagline: "Hall-effect sticks for drift-free precision",
    desc: "Phantom uses Hall-effect sensors for drift-free analog sticks and offers adaptive triggers, textured grips and 40 hours of battery life.",
    features: ["Hall-effect drift-free sticks", "40-hour battery life", "Mappable back paddles"],
    attrs: { platform: "PC / Console", connectivity: "Wireless", extras: "Back paddles" },
    options: [colors(["Crimson", "#c2263f"], ["Arctic", "#f1f1f4"])],
    specs: [{ label: "Latency", value: "< 1 ms (2.4 GHz)" }],
  },
  {
    name: "Pixelcore Nova Pro Controller", brand: "pixelcore", cat: "gaming", price: 79, was: 89, rating: 4.6, reviews: 970, stock: 52, sold: 2500, age: 36, img: 1, tags: ["gaming"],
    tagline: "Pro-grade layout with haptic feedback",
    desc: "Nova Pro adds trigger stops, advanced haptics and a swappable thumbstick set to a familiar, comfortable controller shape.",
    features: ["Advanced haptic feedback", "Adjustable trigger stops", "Swappable thumbsticks"],
    attrs: { platform: "PC / Console", connectivity: "Wireless", extras: "Haptics" },
    options: [colors(["Midnight Blue", "#1f3a8a"], ["Black", "#17161d"])],
    specs: [{ label: "Battery life", value: "Up to 30 hours" }],
  },
  {
    name: "Pixelcore Frost Wired Controller", brand: "pixelcore", cat: "gaming", price: 59, rating: 4.3, reviews: 540, stock: 3, sold: 1200, age: 75, img: 3, tags: ["gaming"],
    tagline: "Zero-lag wired play in frost white",
    desc: "A braided 3 m USB-C cable, instant response and tournament-ready accuracy — Frost is built for competitive play.",
    features: ["3 m braided USB-C cable", "Zero-latency wired connection", "Textured anti-slip grips"],
    attrs: { platform: "PC", connectivity: "Wired", extras: "Textured grips" },
    specs: [{ label: "Cable length", value: "3 m" }],
  },
  {
    name: "Pixelcore Camo Elite Controller", brand: "pixelcore", cat: "gaming", price: 89, was: 109, rating: 4.5, reviews: 412, stock: 29, sold: 880, age: 9, img: 5, tags: ["gaming"],
    tagline: "Limited camo edition with back paddles",
    desc: "A limited-edition camo finish on the Elite platform with four remappable paddles, hair-trigger locks and a carry case.",
    features: ["Four remappable back paddles", "Hair-trigger locks", "Premium carry case included"],
    attrs: { platform: "PC / Console", connectivity: "Wireless", extras: "Back paddles" },
    specs: [{ label: "Edition", value: "Limited camo" }],
  },

  /* Books */
  {
    name: "The Quiet Algorithm", brand: "folio", cat: "books", price: 24, rating: 4.6, reviews: 842, stock: 200, sold: 3300, age: 10, img: 0, feat: true,
    tagline: "How software quietly shapes everyday choices",
    desc: "A sharp, accessible look at the invisible systems behind our feeds, maps and shopping carts — and how to take back control.",
    features: ["336 pages, hardcover edition", "Includes a reading guide", "Illustrated with 40 original diagrams"],
    attrs: { genre: "Technology", format: "Hardcover", language: "English" },
    options: [choice("format", "Format", ["Hardcover"], ["Paperback", -6], ["Audiobook", -4])],
    specs: [{ label: "Pages", value: "336" }, { label: "Publisher", value: "Folio Press" }],
  },
  {
    name: "Harbor Lights: A Novel", brand: "folio", cat: "books", price: 18, rating: 4.4, reviews: 1204, stock: 160, sold: 2800, age: 55, img: 1,
    tagline: "A seaside family saga across three generations",
    desc: "When a lighthouse keeper's granddaughter returns to the coast, long-buried secrets surface in this warm, beautifully observed novel.",
    features: ["Bestselling literary fiction", "Reading-group guide included", "Paperback with French flaps"],
    attrs: { genre: "Fiction", format: "Paperback", language: "English" },
    specs: [{ label: "Pages", value: "412" }],
  },
  {
    name: "The Everyday Stoic: Daily Practices", brand: "folio", cat: "books", price: 22, was: 28, rating: 4.7, reviews: 1630, stock: 140, sold: 4200, age: 80, img: 2,
    tagline: "365 short lessons in calm and resilience",
    desc: "A practical, modern guide to stoic thinking with one short reflection and exercise for each day of the year.",
    features: ["365 daily reflections", "Ribbon marker and lay-flat binding", "Written by a clinical psychologist"],
    attrs: { genre: "Self-development", format: "Hardcover", language: "English" },
    specs: [{ label: "Pages", value: "384" }],
  },
  {
    name: "The Atlas of Small Cities", brand: "folio", cat: "books", price: 38, rating: 4.8, reviews: 305, stock: 55, sold: 640, age: 7, img: 4,
    tagline: "A visual journey through 80 remarkable towns",
    desc: "Rich photography and engaging essays celebrate small cities around the world — their food, architecture and rhythms of daily life.",
    features: ["Large-format coffee-table edition", "400 colour photographs", "Fold-out illustrated maps"],
    attrs: { genre: "Travel", format: "Hardcover", language: "English" },
    specs: [{ label: "Pages", value: "288" }],
  },

  /* Toys */
  {
    name: "Brickwell Tumble Tower Wooden Game", brand: "brickwell", cat: "toys", price: 29, rating: 4.6, reviews: 1120, stock: 110, sold: 3100, age: 14, img: 0,
    tagline: "The classic stacking game in solid beech",
    desc: "54 sanded beech blocks, a storage box and a rulebook for the thrilling stack-and-pull game the whole family can enjoy.",
    features: ["54 sanded beech blocks", "Sturdy wooden storage box", "For 2 or more players"],
    attrs: { age: "6+ years", type: "Family game", material: "Beech wood" },
    specs: [{ label: "Players", value: "2+" }],
  },
  {
    name: "Brickwell Heritage Wooden Board Game", brand: "brickwell", cat: "toys", price: 44, was: 54, rating: 4.5, reviews: 380, stock: 40, sold: 770, age: 33, img: 1,
    tagline: "Handcrafted race game with painted pieces",
    desc: "A beautifully crafted board game with painted wooden pieces, a foldable board and rules that are easy to learn and fun to master.",
    features: ["Hand-painted wooden pieces", "Foldable hardwood board", "2–4 players, ages 7+"],
    attrs: { age: "7+ years", type: "Board game", material: "Wood" },
    specs: [{ label: "Players", value: "2–4" }],
  },
  {
    name: "Brickwell Creative Builder 500-Piece Set", brand: "brickwell", cat: "toys", price: 49, rating: 4.7, reviews: 905, stock: 65, sold: 2400, age: 3, img: 4, feat: true,
    tagline: "Colourful bricks for endless building",
    desc: "500 colourful, compatible bricks with over 40 build ideas included — a creative playset that grows with your child's imagination.",
    features: ["500 bricks in 12 colours", "Compatible with major brick brands", "Includes 40+ build ideas booklet"],
    attrs: { age: "5+ years", type: "Building set", material: "ABS plastic" },
    specs: [{ label: "Pieces", value: "500" }],
  },
  {
    name: "Brickwell Little Architect Wooden Blocks", brand: "brickwell", cat: "toys", price: 39, was: 45, rating: 4.8, reviews: 540, stock: 50, sold: 1500, age: 29, img: 5,
    tagline: "100 natural wooden blocks for early builders",
    desc: "Smooth, child-safe wooden blocks in assorted shapes encourage creativity, balance and early problem-solving skills.",
    features: ["100 natural wood blocks", "Non-toxic water-based finish", "Includes cotton storage bag"],
    attrs: { age: "2+ years", type: "Building set", material: "Wood" },
    specs: [{ label: "Pieces", value: "100" }],
  },

  /* Kitchen */
  {
    name: "Hearth Barista Espresso Machine", brand: "hearth", cat: "kitchen", price: 329, was: 399, rating: 4.7, reviews: 1085, stock: 27, sold: 2100, age: 20, img: 0, feat: true, tags: ["smart", "wfh"],
    tagline: "15-bar pump with a built-in steam wand",
    desc: "Make café-quality espresso, cappuccino and lattes at home. Barista has a thermoblock heater, a precise PID controller and a professional steam wand.",
    features: ["15-bar Italian pump, PID temperature control", "Professional steam wand", "1.8 L removable water tank"],
    attrs: { type: "Espresso machine", power: "1450 W", capacity: "1.8 L" },
    options: [colors(["Stainless", "#c6c6cc"], ["Matte Black", "#1b1a20"])],
    specs: [{ label: "Pressure", value: "15 bar" }],
  },
  {
    name: "Hearth Pro Series Kitchen Appliance Set", brand: "hearth", cat: "kitchen", price: 249, rating: 4.5, reviews: 365, stock: 22, sold: 700, age: 35, img: 1, tags: ["smart"],
    tagline: "Blender, mixer and kettle in matte black",
    desc: "A coordinated set that covers everyday cooking — a 1200 W blender, a hand mixer and a 1.7 L variable-temperature kettle.",
    features: ["1200 W high-speed blender", "5-speed hand mixer", "1.7 L variable-temperature kettle"],
    attrs: { type: "Appliance set", power: "1200 W", capacity: "1.7 L" },
    specs: [{ label: "Pieces", value: "3" }],
  },
  {
    name: "Hearth Retro Cream Appliance Trio", brand: "hearth", cat: "kitchen", price: 189, was: 229, rating: 4.4, reviews: 214, stock: 16, sold: 430, age: 62, img: 4,
    tagline: "Vintage-style toaster, kettle and mixer",
    desc: "Retro looks meet modern performance — a two-slice toaster, a rapid-boil kettle and a stand mixer in a soft cream finish.",
    features: ["Two-slice wide-slot toaster", "1.5 L rapid-boil kettle", "Stand mixer with 3 attachments"],
    attrs: { type: "Appliance set", power: "1000 W", capacity: "1.5 L" },
    options: [colors(["Cream", "#efe4cc"], ["Powder Blue", "#a9c7dc"])],
    specs: [{ label: "Pieces", value: "3" }],
  },
  {
    name: "Hearth Drip Coffee Maker 12-Cup", brand: "hearth", cat: "kitchen", price: 89, rating: 4.3, reviews: 493, stock: 58, sold: 1600, age: 100, img: 3, tags: ["smart"],
    tagline: "Programmable brewing with a thermal carafe",
    desc: "Schedule your morning brew, choose your strength and keep coffee hot for hours in the double-wall thermal carafe.",
    features: ["Programmable 24-hour timer", "Brew-strength selector", "Double-wall thermal carafe"],
    attrs: { type: "Coffee maker", power: "1100 W", capacity: "1.8 L" },
    specs: [{ label: "Cups", value: "12" }],
  },

  /* Automotive */
  {
    name: "Torque Leather Steering Wheel Cover", brand: "torque", cat: "automotive", price: 34, rating: 4.4, reviews: 612, stock: 140, sold: 1900, age: 15, img: 3,
    tagline: "Hand-stitched grip in soft microfibre leather",
    desc: "A hand-stitched, anti-slip steering wheel cover that improves grip and comfort in every season.",
    features: ["Breathable microfibre leather", "Anti-slip inner lining", "Fits 37–39 cm steering wheels"],
    attrs: { type: "Interior", fits: "Universal (37–39 cm)", power: "None" },
    options: [colors(["Black", "#17161d"], ["Black / Red", "#b3263a"])],
    specs: [{ label: "Fits", value: "37–39 cm" }],
  },
  {
    name: "Torque Aroma Car Air Freshener Set", brand: "torque", cat: "automotive", price: 19, rating: 4.2, reviews: 321, stock: 300, sold: 2700, age: 44, img: 4,
    tagline: "Six-week fragrance, vent or mirror mount",
    desc: "Slow-release fragrance pods in three signature scents that clip onto vents or hang from the rearview mirror.",
    features: ["Three signature scents", "Up to six weeks of fragrance", "Vent clip or mirror-hang design"],
    attrs: { type: "Interior", fits: "Universal", power: "None" },
    specs: [{ label: "Contents", value: "3 pods, 2 mounts" }],
  },
  {
    name: "Torque Smart Dash Cam 4K", brand: "torque", cat: "automotive", price: 119, was: 149, rating: 4.6, reviews: 874, stock: 33, sold: 1600, age: 8, img: 2, feat: true, tags: ["smart"],
    tagline: "4K recording with GPS and night vision",
    desc: "A 4K front dash cam with GPS logging, parking monitor, night vision and an app for instant clip sharing over Wi-Fi.",
    features: ["4K Ultra HD with HDR night vision", "Built-in GPS and Wi-Fi app", "24-hour parking monitor mode"],
    attrs: { type: "Electronics", fits: "Universal", power: "12V socket" },
    specs: [{ label: "Storage", value: "Supports up to 256GB" }],
  },
  {
    name: "Torque Magnetic Dash Phone Mount", brand: "torque", cat: "automotive", price: 29, rating: 4.5, reviews: 1480, stock: 210, sold: 4400, age: 58, img: 1,
    tagline: "One-hand magnetic mount with wireless charging",
    desc: "A strong magnetic phone mount with 15 W wireless charging and a 360° adjustable arm that fits dash and vent positions.",
    features: ["15 W wireless fast charging", "Strong N52 magnets, 360° rotation", "Fits dash or vent positions"],
    attrs: { type: "Electronics", fits: "Universal", power: "12V socket" },
    options: [colors(["Black", "#17161d"], ["Silver", "#c6c6cc"])],
    specs: [{ label: "Charging", value: "15 W Qi" }],
  },
]);
