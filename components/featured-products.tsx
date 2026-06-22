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
            eyebrow="Featured products"
            title="Objects with quiet power and unmistakable presence."
            description="A curated suite of devices, audio, and wearables engineered with obsessive materials, invisible performance, and retail-grade delight."
          />
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-sm rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 text-sm leading-6 text-zinc-400 backdrop-blur-xl"
          >
            Launch pricing includes private setup, priority delivery, and limited edition Webaac care for early collectors.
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
