"use client";

import { motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { AnimatedSection } from "@/components/animated-section";
import { products } from "@/data/products";

export function FeaturedProducts() {
  return (
    <AnimatedSection id="products" className="px-4 py-24 sm:py-32">
      <div className="container">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Trending now"
            title="Modern essentials with the posture of couture."
            description="Seasonal icons across tailoring, soft structure, footwear, and elevated basics. Each piece is styled for a complete wardrobe, not a single moment."
          />
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-sm rounded-[2rem] border border-black/10 bg-white/70 p-5 text-sm leading-6 text-zinc-600 backdrop-blur-xl"
          >
            Complimentary priority shipping, atelier packaging, and first access to limited sizes are included for members this season.
          </motion.div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
