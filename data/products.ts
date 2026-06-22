export type Product = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  compareAt?: string;
  rating: number;
  reviews: number;
  category: string;
  tag: string;
  image: string;
  hoverImage: string;
  images: string[];
  specs: string[];
  sizes: string[];
  colors: { name: string; value: string }[];
  material: string;
  care: string;
  stock: string;
};

export const products: Product[] = [
  {
    id: "va-oversized-hoodie",
    title: "Oversized Atelier Hoodie",
    subtitle: "Luxury Basics",
    description:
      "A sculptural heavyweight hoodie cut with dropped shoulders, brushed fleece, and a gallery-clean silhouette.",
    price: "$188",
    compareAt: "$240",
    rating: 4.9,
    reviews: 428,
    category: "Essentials",
    tag: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1300&q=90",
    hoverImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Relaxed fit", "Heavy brushed fleece", "Made in Portugal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian", value: "#111111" },
      { name: "Oat", value: "#D8C9B3" },
      { name: "Stone", value: "#A7A29A" },
    ],
    material: "460gsm organic cotton fleece",
    care: "Cold wash, lay flat to dry",
    stock: "Low stock",
  },
  {
    id: "va-linen-shirt",
    title: "Relaxed Linen Shirt",
    subtitle: "Summer Collection",
    description:
      "French linen with a liquid drape, mother-of-pearl buttons, and a softened resort collar.",
    price: "$164",
    rating: 4.8,
    reviews: 213,
    category: "Women",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1300&q=90",
    hoverImage:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Resort collar", "French linen", "Mother-of-pearl buttons"],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", value: "#F5F1E8" },
      { name: "Sage", value: "#8D927F" },
      { name: "Ink", value: "#1E2430" },
    ],
    material: "100% French linen",
    care: "Machine wash gentle, steam to shape",
    stock: "In stock",
  },
  {
    id: "va-minimal-sneaker",
    title: "Minimal Court Sneaker",
    subtitle: "Accessories",
    description:
      "Italian leather court sneakers with quiet branding, tonal stitching, and a cushioned recycled sole.",
    price: "$320",
    rating: 4.9,
    reviews: 517,
    category: "Shoes",
    tag: "Limited",
    image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1300&q=90",
    hoverImage:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Italian leather", "Recycled sole", "Tonal monogram"],
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Chalk", value: "#EEE9DF" },
      { name: "Black", value: "#111111" },
      { name: "Taupe", value: "#9B8C7B" },
    ],
    material: "Italian leather upper, recycled rubber sole",
    care: "Wipe clean, condition monthly",
    stock: "Selling fast",
  },
  {
    id: "va-classic-blazer",
    title: "Classic Sculpted Blazer",
    subtitle: "Business Wear",
    description:
      "A sharply tailored wool blazer with a precise waist, satin-lined interior, and elongated lapel.",
    price: "$620",
    rating: 4.7,
    reviews: 176,
    category: "Men",
    tag: "Editor Pick",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1300&q=90",
    hoverImage:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1300&q=90",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1300&q=90",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1300&q=90",
    ],
    specs: ["Tailored waist", "Satin lining", "Horn buttons"],
    sizes: ["36", "38", "40", "42", "44"],
    colors: [
      { name: "Noir", value: "#111111" },
      { name: "Charcoal", value: "#414141" },
      { name: "Sand", value: "#C4B59C" },
    ],
    material: "Italian wool twill",
    care: "Dry clean only",
    stock: "In stock",
  },
];

export const categories = [
  {
    title: "Women",
    description: "Fluid tailoring, elevated basics, evening texture, and pieces made for modern movement.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=90",
    count: "42 pieces",
  },
  {
    title: "Men",
    description: "Quiet suiting, structured layers, knitwear, and refined essentials with architectural ease.",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=90",
    count: "38 pieces",
  },
  {
    title: "Accessories",
    description: "Italian leather, sculptural footwear, minimal bags, and finishing pieces for every uniform.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=90",
    count: "27 pieces",
  },
];

export const lookbook = [
  {
    title: "Resort Minimalism",
    copy: "Linen, silk, and washed cotton in softened neutrals for heat, travel, and unhurried days.",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=90",
  },
  {
    title: "Tailored Off-Duty",
    copy: "Oversized coats, precise trousers, and tactile knits designed to move from studio to dinner.",
    image:
      "https://images.unsplash.com/photo-1485231183945-fffde7cc051e?auto=format&fit=crop&w=1400&q=90",
  },
];

export const materials = [
  "Organic Cotton",
  "Merino Wool",
  "Italian Leather",
  "French Linen",
  "Japanese Denim",
  "Premium Silk",
  "Recycled Nylon",
  "Performance Knit",
];

export const testimonials = [
  {
    quote:
      "Velora feels considered in the way great hotels feel considered. The fabrics are quiet, the cuts are exact, and everything works together.",
    name: "Mira Chen",
    role: "Verified purchase, New York",
    product: "Relaxed Linen Shirt",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=90",
  },
  {
    quote:
      "The blazer has the kind of shoulder line I usually only find after alterations. It looks composed without feeling formal.",
    name: "Julian Ross",
    role: "Verified purchase, London",
    product: "Classic Sculpted Blazer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=90",
  },
  {
    quote:
      "The hoodie is heavy, soft, and intentional. It made my daily uniform feel finished.",
    name: "Amara Stone",
    role: "Verified purchase, Los Angeles",
    product: "Oversized Atelier Hoodie",
    image:
      "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?auto=format&fit=crop&w=400&q=90",
  },
];

export const faqs = [
  {
    question: "Is Velora Atelier a static storefront?",
    answer:
      "Yes. This experience is fully static and frontend-only, with premium product discovery, quick view interactions, and no backend, database, or authentication.",
  },
  {
    question: "How are collections and sizes represented?",
    answer:
      "Every featured piece includes collection context, sizes, colors, material notes, care guidance, stock status, and ratings for a realistic fashion shopping flow.",
  },
  {
    question: "Does the experience remain responsive and accessible?",
    answer:
      "Yes. Layouts, controls, focus states, image sizing, and reduced-motion preferences are preserved across desktop, tablet, and mobile.",
  },
];
