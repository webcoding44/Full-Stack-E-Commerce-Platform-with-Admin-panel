import { imagePools, pexels } from "./media";

/* ------------------------------- Hero ------------------------------- */

export interface HeroSlide {
  id: string;
  tone: "dark" | "light";
  background: string;
  accent: string;
  badge: string;
  headline: [string, string];
  description: string;
  cta: { label: string; href: string };
  secondary: { label: string; href: string };
  image: string;
  imageAlt: string;
  chip: { label: string; value: string };
  highlights: string[];
}

export const heroSlides: HeroSlide[] = [
  {
    id: "tech",
    tone: "dark",
    background: "linear-gradient(115deg, #08051a 0%, #170a40 55%, #2c1073 100%)",
    accent: "#8450ff",
    badge: "New launch · Electronics",
    headline: ["Sound that", "moves you."],
    description:
      "Adaptive noise cancelling, 40-hour battery and studio-tuned drivers. Discover the new generation of premium audio and smart devices.",
    cta: { label: "Shop electronics", href: "/categories/electronics" },
    secondary: { label: "Explore smartphones", href: "/categories/smartphones" },
    image: pexels(imagePools.electronics[0], 1600),
    imageAlt: "Premium wireless headphones on a dark studio podium",
    chip: { label: "Aether Studio ANC", value: "From $279" },
    highlights: ["Free delivery over $100", "2-year warranty", "30-day returns"],
  },
  {
    id: "fashion",
    tone: "light",
    background: "linear-gradient(115deg, #f4effe 0%, #e9defd 55%, #f6ede0 100%)",
    accent: "#6628f2",
    badge: "Season edit · Fashion & Shoes",
    headline: ["Step into", "the new season."],
    description:
      "Heritage denim, tailored outerwear and sneakers in fresh colourways. Wardrobe staples built to last well beyond one season.",
    cta: { label: "Shop fashion", href: "/categories/fashion" },
    secondary: { label: "Browse sneakers", href: "/categories/shoes" },
    image: pexels(imagePools.fashion[0], 1600),
    imageAlt: "White mesh sneakers on a clean background",
    chip: { label: "Up to 30% off", value: "Selected styles" },
    highlights: ["Free returns", "Sustainable materials", "New drops weekly"],
  },
  {
    id: "home",
    tone: "dark",
    background: "linear-gradient(115deg, #0e0d12 0%, #1f1a22 55%, #2b2230 100%)",
    accent: "#cbf43e",
    badge: "Home edit · Furniture & Decor",
    headline: ["Make home", "feel like you."],
    description:
      "Velvet armchairs, sculptural lighting and handmade ceramics. Furniture and decor designed for comfort and made for living.",
    cta: { label: "Shop home & living", href: "/categories/home-living" },
    secondary: { label: "Shop furniture", href: "/categories/furniture" },
    image: pexels(imagePools.furniture[0], 1600),
    imageAlt: "Green velvet armchair, brass floor lamp and ceramic vases in a moody living room",
    chip: { label: "Oakline Lounge Chair", value: "From $459" },
    highlights: ["5-year frame warranty", "White-glove delivery", "Easy assembly"],
  },
];

/* --------------------------- Trust & benefits --------------------------- */

export const trustBenefits = [
  { icon: "shield-check", title: "Secure payments", text: "Encrypted checkout with trusted payment providers.", href: "/info/help-center" },
  { icon: "truck", title: "Free shipping", text: "Free standard delivery on all orders over $100.", href: "/info/shipping-info" },
  { icon: "rotate-ccw", title: "Easy returns", text: "30 days to change your mind, no questions asked.", href: "/info/returns-refunds" },
  { icon: "headset", title: "24/7 support", text: "Real people ready to help, any time you need us.", href: "/info/contact-us" },
  { icon: "badge-check", title: "Official warranty", text: "Genuine products backed by brand warranties.", href: "/info/warranty" },
] as const;

/* ------------------------------ Testimonials ------------------------------ */

export const testimonials = [
  { name: "Maya Thompson", role: "Verified buyer · Electronics", rating: 5, quote: "The Studio ANC headphones arrived the next day and the packaging felt genuinely premium. Checkout was effortless." },
  { name: "Daniel Okafor", role: "Verified buyer · Furniture", rating: 5, quote: "Our new sofa is stunning and the delivery team was fantastic. Lumora's returns promise gave me the confidence to order online." },
  { name: "Sofia Marchetti", role: "Verified buyer · Fashion", rating: 5, quote: "Beautiful quality on the leather jacket, exactly like the photos. Sizing advice in the reviews was spot on." },
  { name: "James Whitfield", role: "Verified buyer · Outdoors", rating: 4, quote: "The Summit 55 pack has been through three trips already without a single complaint. Great value and quick shipping." },
  { name: "Aiko Tanaka", role: "Verified buyer · Beauty", rating: 5, quote: "Gentle, effective and the duo pack lasts for months. Customer support answered my ingredient question within minutes." },
] as const;

/* ------------------------------ Footer / info ------------------------------ */

export const footerColumns = [
  {
    title: "Customer service",
    links: [
      { label: "Help Center", href: "/info/help-center" },
      { label: "Track Order", href: "/info/track-order" },
      { label: "Shipping Info", href: "/info/shipping-info" },
      { label: "Returns & Refunds", href: "/info/returns-refunds" },
      { label: "Contact Us", href: "/info/contact-us" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/info/about-us" },
      { label: "Careers", href: "/info/careers" },
      { label: "Warranty", href: "/info/warranty" },
      { label: "Best Sellers", href: "/best-sellers" },
      { label: "Deals", href: "/deals" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/info/privacy-policy" },
      { label: "Terms & Conditions", href: "/info/terms-conditions" },
      { label: "Returns Policy", href: "/info/returns-refunds" },
    ],
  },
] as const;

export interface InfoPage {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
}

export const infoPages: InfoPage[] = [
  {
    slug: "help-center",
    title: "Help Center",
    intro: "Answers to the questions we hear most. Can't find what you need? Our support team is available 24/7.",
    sections: [
      { heading: "Orders & delivery", body: "Orders ship within one business day. You'll receive a tracking link by email as soon as your parcel leaves our warehouse." },
      { heading: "Payments", body: "Payments are processed securely by our payment provider. We never see or store your full card number or CVV." },
      { heading: "Your account", body: "Account sign-in is coming soon. Until then you can check out as a guest and keep your cart and wishlist on this device." },
    ],
  },
  {
    slug: "track-order",
    title: "Track Your Order",
    intro: "Use the tracking link in your shipping confirmation email to follow your parcel in real time.",
    sections: [
      { heading: "Can't find your email?", body: "Check your spam folder first. If it isn't there, contact support with your order number and we'll resend it right away." },
      { heading: "Delivery estimates", body: "Standard delivery takes 3–5 business days. Express delivery takes 1–2 business days. Large furniture items are delivered by appointment." },
    ],
  },
  {
    slug: "shipping-info",
    title: "Shipping Information",
    intro: "Fast, tracked delivery on every order.",
    sections: [
      { heading: "Rates", body: "Standard shipping is $9.99 and free on orders over $100. Express shipping is $19.99 for delivery in 1–2 business days." },
      { heading: "Coverage", body: "We currently deliver to the United States, Canada, the United Kingdom and the European Union." },
    ],
  },
  {
    slug: "returns-refunds",
    title: "Returns & Refunds",
    intro: "Not quite right? Return most items within 30 days for a full refund.",
    sections: [
      { heading: "How returns work", body: "Items must be unused and in their original packaging. Start a return from your confirmation email and we'll send a prepaid label for eligible orders." },
      { heading: "Refund timing", body: "Refunds are issued to your original payment method within 5–7 business days of us receiving the return." },
      { heading: "Exceptions", body: "For hygiene reasons, opened beauty products and personal care items cannot be returned unless faulty." },
    ],
  },
  {
    slug: "warranty",
    title: "Official Warranty",
    intro: "Every product is sold by an authorised retailer and covered by the manufacturer's warranty.",
    sections: [
      { heading: "Coverage", body: "Warranty length varies by product and brand — from one year on accessories to five years on selected furniture frames and watches." },
      { heading: "Making a claim", body: "Contact support with your order number and a short description or photo of the issue, and we'll coordinate the repair or replacement." },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    intro: "We collect only what we need to process your order and improve your experience.",
    sections: [
      { heading: "What we collect", body: "Contact details, delivery address and simulated order history are stored in this browser. This demo does not collect or process payment card data." },
      { heading: "Your rights", body: "You may request access to, correction of, or deletion of your personal data at any time by contacting support." },
    ],
  },
  {
    slug: "terms-conditions",
    title: "Terms & Conditions",
    intro: "The terms that apply when you browse and shop on Lumora.",
    sections: [
      { heading: "Orders", body: "An order is accepted once payment has been confirmed by our payment provider and we have sent you a confirmation email." },
      { heading: "Pricing", body: "Prices are shown in US dollars and include applicable discounts. Taxes and shipping are calculated at checkout." },
    ],
  },
  {
    slug: "about-us",
    title: "About Lumora",
    intro: "A premium multi-category store built around quality, transparency and service.",
    sections: [
      { heading: "Our story", body: "Lumora started with a simple idea: shopping online should feel as considered as walking into a great store. We curate across categories and partner with brands we'd happily recommend to friends." },
      { heading: "Our promise", body: "Genuine products, honest descriptions, fast delivery and returns that don't make you jump through hoops." },
    ],
  },
  {
    slug: "careers",
    title: "Careers",
    intro: "Help us build the next generation of online shopping.",
    sections: [
      { heading: "Open roles", body: "We're hiring across engineering, design, merchandising and customer experience. Send your portfolio or CV to careers@lumora.example." },
    ],
  },
  {
    slug: "contact-us",
    title: "Contact Us",
    intro: "We're here to help, day or night.",
    sections: [
      { heading: "Support", body: "Email support@lumora.example or call +1 (800) 555-0142. Average response time is under 10 minutes." },
      { heading: "Press & partnerships", body: "For media enquiries and brand partnerships, write to partners@lumora.example." },
    ],
  },
];

/* ---------------------- Reviews & FAQs (mock generator) ---------------------- */

export const reviewAuthors = ["Olivia R.", "Noah B.", "Emma L.", "Liam K.", "Ava P.", "Lucas M.", "Mia S.", "Ethan D.", "Isla W.", "Mateo G.", "Chloe H.", "Oscar T."];

export const reviewTemplates = [
  { rating: 5, title: "Exceeded expectations", body: "Quality is excellent and it looks even better in person. Arrived quickly and well packaged — I'd happily buy again." },
  { rating: 5, title: "Worth every penny", body: "I compared a few alternatives and this was the clear winner on build quality and value. Setup was effortless." },
  { rating: 4, title: "Really solid choice", body: "Does exactly what it promises. Knocked one star off only because delivery took a day longer than estimated." },
  { rating: 5, title: "Gift that landed perfectly", body: "Bought this as a gift and the recipient loved it. The presentation and finish are far better than the price suggests." },
  { rating: 4, title: "Great, with small quirks", body: "Very happy overall. The details are well considered, though the instructions could be clearer for first-time users." },
  { rating: 3, title: "Good but not perfect", body: "It's good value and works well day to day, but I expected slightly more polish in a couple of areas." },
  { rating: 5, title: "Five stars from me", body: "Build quality feels premium and it's been faultless since day one. Customer support was helpful when I had a question." },
];

export const faqTemplates = (name: string) => [
  { question: `How long does delivery take for the ${name}?`, answer: "Standard delivery takes 3–5 business days and express delivery takes 1–2 business days. Orders over $100 ship free with standard delivery." },
  { question: "What is your return policy?", answer: "You can return unused items in their original packaging within 30 days for a full refund. Opened beauty and personal care items are excluded unless faulty." },
  { question: "Does this product include an official warranty?", answer: "Yes. Every product is sold by an authorised retailer and covered by the manufacturer's warranty. See the Warranty tab for details." },
  { question: "Can I change or cancel my order?", answer: "Orders can be changed or cancelled until they're dispatched, usually within a few hours of purchase. Contact support as soon as possible." },
];
