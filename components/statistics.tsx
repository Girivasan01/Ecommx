"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/animated-section";

const stats = [
  { value: "24k+", label: "early collectors" },
  { value: "4.9/5", label: "average rating" },
  { value: "38%", label: "lower packaging waste" },
  { value: "72hr", label: "priority delivery window" },
];

export function Statistics() {
  return (
    <AnimatedSection className="px-4 py-12">
      <div className="container">
        <div className="grid overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.045] backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="border-white/10 p-7 sm:border-r last:border-r-0"
            >
              <p className="text-4xl font-semibold text-white sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-zinc-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
