export type Product = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  rating: number;
  reviews: number;
  category: string;
  tag: string;
  image: string;
  images: string[];
  specs: string[];
};

export const products: Product[] = [
  {
    id: "wa-arc-one",
    title: "Arc One",
    subtitle: "Ceramic AI phone",
    description:
      "A hand-polished titanium device with an adaptive display, edge AI, and studio-grade computational optics.",
    price: "$1,249",
    rating: 4.9,
    reviews: 382,
    category: "Devices",
    tag: "New arrival",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["A19 neural core", "Ceramic shield", "48 hr battery"],
  },
  {
    id: "wa-aura-pad",
    title: "Aura Pad",
    subtitle: "OLED creative tablet",
    description:
      "A wafer-thin canvas with true-black OLED, pressure fluent glass, and a magnetic studio keyboard.",
    price: "$1,899",
    rating: 4.8,
    reviews: 214,
    category: "Studio",
    tag: "Editor pick",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Tandem OLED", "120Hz glass", "Studio keyboard"],
  },
  {
    id: "wa-sonic-air",
    title: "Sonic Air",
    subtitle: "Spatial audio earbuds",
    description:
      "Adaptive silence, lossless audio, and a sculpted aluminum case built for all-day movement.",
    price: "$349",
    rating: 4.9,
    reviews: 517,
    category: "Audio",
    tag: "Best seller",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Lossless mode", "ANC 3.0", "30 hr case"],
  },
  {
    id: "wa-nova-watch",
    title: "Nova Watch",
    subtitle: "Sapphire health watch",
    description:
      "A precision-milled wearable with cellular autonomy, luminous sapphire, and predictive wellness sensing.",
    price: "$799",
    rating: 4.7,
    reviews: 189,
    category: "Wearables",
    tag: "Limited",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Sapphire face", "LTE", "5-day battery"],
  },
];

export const categories = [
  {
    title: "Personal Devices",
    description: "Phones, watches, and pocket-scale AI designed as everyday objects of desire.",
    image:
      "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&w=1200&q=90",
    count: "18 pieces",
  },
  {
    title: "Studio Hardware",
    description: "Displays, tablets, and desk instruments for founders, creators, and operators.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=90",
    count: "12 pieces",
  },
  {
    title: "Acoustic Systems",
    description: "Immersive personal audio and sculptural home sound with disciplined silence.",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=90",
    count: "9 pieces",
  },
];

export const testimonials = [
  {
    quote:
      "Webaac feels like the first technology house that understands restraint. The products are powerful, but the experience is calm.",
    name: "Mira Chen",
    role: "Design Partner, Northline",
  },
  {
    quote:
      "Every interaction has a level of finish we usually only see in luxury fashion. The hardware disappears into the ritual.",
    name: "Julian Ross",
    role: "Founder, Ravel Labs",
  },
  {
    quote:
      "The Arc One became the device our executive team actually wanted to carry. Beautiful, fast, and quietly confident.",
    name: "Amara Stone",
    role: "COO, Meridian Works",
  },
];

export const faqs = [
  {
    question: "Is Webaac a real ecommerce checkout?",
    answer:
      "This landing page is fully static by design. It presents premium product discovery interactions without a backend, database, or authentication.",
  },
  {
    question: "Are the products responsive across devices?",
    answer:
      "Yes. The layout, typography, cards, imagery, and controls are tuned for desktop, tablet, and mobile breakpoints.",
  },
  {
    question: "Does the site support reduced motion?",
    answer:
      "Yes. Global CSS respects reduced-motion preferences while keeping the interface polished for everyone.",
  },
];
