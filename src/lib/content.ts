/** Exact copy pulled from splendidseller.com — do not invent replacements. */

export const SITE = {
  name: "Splendidseller",
  supportEmail: "splendidseller9@gmail.com",
  liveChat: "Live chat available - Monday - Friday 9am - 5pm CET",
} as const;

export const PROMO_BANNERS = [
  "Don’t Miss Out – UPTO 50% Off",
  "Buy 2, Get 10% Off • Buy 3, Get 20% Off",
] as const;

export const NAV_ITEMS = [
  "Home",
  "All collections",
  "Christmas Gifts",
  "New Arrivals",
  "Beauty",
  "Fragrance",
  "Stanley",
  "Contact",
  "Profile",
  "Orders",
  "Search",
] as const;

export const HERO = {
  eyebrow: "BEAUTY • FRAGRANCES • A BRIGHTER YOU.",
  headline: "TIMELESS BEAUTY: A MORE RADIANT YOU.",
  subcopy: "Luxury fragrances and beauty essentials, crafted for every moment.",
  cta: "SHOP NOW",
  sideTag: "BEAUTY CONFIDENCE EVERYDAY LUXURY",
  sideSlogan: "MORE THAN BEAUTY A BRIGHTER YOU.",
  badges: [
    "CLEAN INGREDIENTS",
    "PREMIUM QUALITY",
    "WORLDWIDE SHIPPING",
  ] as const,
} as const;

export const TRUST_POINTS = [
  {
    title: "Authentic products",
    description: "Genuine beauty & fragrance.",
  },
  {
    title: "Fast shipping",
    description: "Reliable delivery on your order.",
  },
  {
    title: "Easy returns",
    description: "Simple & customer-friendly policy.",
  },
  {
    title: "Secure checkout",
    description: "Safe & protected payments.",
  },
] as const;

export type Product = {
  id: string;
  title: string;
  price: string;
};

export type Collection = {
  id: string;
  name: string;
  products: Product[];
};

const placeholderProducts = (prefix: string): Product[] =>
  Array.from({ length: 4 }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: "Example product title",
    price: "$19.99",
  }));

export const COLLECTIONS: Collection[] = [
  {
    id: "christmas-gifts",
    name: "Christmas Gifts",
    products: placeholderProducts("xmas"),
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    products: placeholderProducts("new"),
  },
  {
    id: "beauty",
    name: "Beauty",
    products: placeholderProducts("beauty"),
  },
  {
    id: "fragrance",
    name: "Fragrance",
    products: placeholderProducts("fragrance"),
  },
  {
    id: "stanley",
    name: "Stanley",
    products: placeholderProducts("stanley"),
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Genuine beauty & fragrance — exactly what I look for. Packaging felt premium and arrived carefully.",
    name: "Amelia R.",
    detail: "Fragrance collection",
  },
  {
    quote:
      "Reliable delivery on my order and the checkout felt secure. I’ll be back for Christmas Gifts next.",
    name: "Noah K.",
    detail: "Christmas Gifts",
  },
  {
    quote:
      "Simple & customer-friendly policy when I needed a return. Support was clear and calm.",
    name: "Sofia M.",
    detail: "Customer Care",
  },
] as const;

export const FAQS = [
  {
    question: "Are the products authentic?",
    answer:
      "Yes. We focus on authentic products — genuine beauty & fragrance sourced with care.",
  },
  {
    question: "How fast is shipping?",
    answer:
      "We offer fast shipping with reliable delivery on your order. Timing can vary by destination.",
  },
  {
    question: "What is your returns policy?",
    answer:
      "Easy returns with a simple & customer-friendly policy. Reach us via Support Email for help.",
  },
  {
    question: "Is checkout secure?",
    answer:
      "Secure checkout with safe & protected payments including Visa, Mastercard, PayPal, Apple Pay, Shop Pay, and Google Pay.",
  },
  {
    question: "When is live chat available?",
    answer:
      "Live chat available - Monday - Friday 9am - 5pm CET. You can also email splendidseller9@gmail.com.",
  },
] as const;

export const FOOTER = {
  contactHeading: "Need to Get in Touch?",
  supportLabel: "Support Email:",
  subscribeHeading: "Subscribe to our emails",
  emailPlaceholder: "Email",
  subscribeCta: "Subscribe",
  groups: [
    {
      title: "Customer Care",
      links: ["Search", "Orders", "Profile"],
    },
    {
      title: "Terms & Policies",
      links: ["Contact"],
    },
  ],
  social: ["Facebook", "Instagram"],
  payments: [
    "Visa",
    "Mastercard",
    "PayPal",
    "Apple Pay",
    "Shop Pay",
    "Google Pay",
  ],
} as const;
