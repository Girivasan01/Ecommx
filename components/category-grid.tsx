"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { categories } from "@/data/products";

export function CategoryGrid() {
  return (
    <AnimatedSection id="collections" className="px-4 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Collections"
          title="Wardrobes curated by mood, movement, and silhouette."
          description="Women, men, accessories, outerwear, essentials, and premium seasonal edits organized like a boutique floor."
          align="center"
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.article
              key={category.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="group relative min-h-[500px] overflow-hidden rounded-[2.2rem] border border-black/10 bg-card"
            >
              <Image
                src={category.image}
                alt={category.title}
                width={1200}
                height={1500}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <div className="mb-5 inline-flex rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white backdrop-blur-xl">
                  {category.count}
                </div>
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <h3 className="text-3xl font-semibold leading-tight text-white">{category.title}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-200">{category.description}</p>
                  </div>
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-xl transition-colors group-hover:border-accent/40 group-hover:text-accent">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
