"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/data/products";

export function Testimonials() {
  return (
    <AnimatedSection className="px-4 py-24 sm:py-32">
      <div className="container">
        <SectionHeading
          eyebrow="Customers"
          title="Chosen by founders, designers, and people who notice details."
          description="The Webaac experience is intentionally sparse, meticulously responsive, and made for customers who value atmosphere as much as performance."
          align="center"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.09, duration: 0.7 }}
              whileHover={{ y: -7 }}
              className="rounded-[2rem] border border-white/10 bg-card/70 p-7 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <Quote className="size-7 text-accent" />
                <div className="flex text-accent">
                  {Array.from({ length: 5 }).map((_, star) => (
                    <Star key={star} className="size-4 fill-current" />
                  ))}
                </div>
              </div>
              <blockquote className="mt-7 text-xl font-medium leading-8 text-white">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-8 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="mt-1 text-sm text-zinc-500">{item.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
