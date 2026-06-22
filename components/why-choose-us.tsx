"use client";

import { motion } from "framer-motion";
import { Gem, Hand, Leaf, Ruler, Scissors, Sparkles } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  { title: "Modern tailoring", icon: Ruler, copy: "Relaxed proportions, precise shoulder lines, and hems designed to move with the body." },
  { title: "Premium fabrics", icon: Gem, copy: "Organic cotton, merino wool, French linen, and Italian leather selected for texture and longevity." },
  { title: "Hand finished", icon: Hand, copy: "Buttons, seams, linings, and interior details are reviewed like visible design moments." },
  { title: "Timeless design", icon: Sparkles, copy: "Silhouettes avoid seasonal noise so the wardrobe remains relevant after the campaign ends." },
  { title: "Conscious production", icon: Leaf, copy: "Small-batch manufacturing, recycled materials, and low-waste packaging guide each release." },
  { title: "Alteration mindset", icon: Scissors, copy: "Garments are built with considered ease, clean recovery, and tailoring-friendly construction." },
];

export function WhyChooseUs() {
  return (
    <AnimatedSection id="design" className="px-4 py-24 sm:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Atelier values"
            title="Luxury is felt in the spaces between stitches."
            description="Velora Atelier designs a complete wardrobe system: refined materials, exacting construction, quiet service, and pieces that become more personal with wear."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={staggerItem}
                whileHover={{ y: -6, scale: 1.01 }}
                className="gradient-border rounded-[2rem] bg-white/70 p-6 backdrop-blur-xl"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <benefit.icon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[#111111]">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{benefit.copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
