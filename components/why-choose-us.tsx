"use client";

import { motion } from "framer-motion";
import { BatteryCharging, Gem, LockKeyhole, Recycle, Sparkles, Waves } from "lucide-react";
import { AnimatedSection, staggerContainer, staggerItem } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const benefits = [
  { title: "Cinematic performance", icon: Sparkles, copy: "Edge AI, silent thermals, and tuned displays keep every moment instant and fluid." },
  { title: "Private by architecture", icon: LockKeyhole, copy: "On-device intelligence and encrypted device handoff protect your digital rituals." },
  { title: "Rare materials", icon: Gem, copy: "Ceramic, titanium, sapphire, and recycled alloys finished with jewelry-level tolerances." },
  { title: "Long-life energy", icon: BatteryCharging, copy: "Adaptive battery systems learn your daily cadence and preserve capacity over time." },
  { title: "Acoustic calm", icon: Waves, copy: "Noise control, spatial tuning, and vibration discipline create a quieter environment." },
  { title: "Circular promise", icon: Recycle, copy: "Trade-in, repair, and low-waste packaging are built into every launch." },
];

export function WhyChooseUs() {
  return (
    <AnimatedSection id="design" className="px-4 py-24 sm:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Why Webaac"
            title="Luxury is what remains when friction disappears."
            description="Every product is designed as a complete relationship: hardware, software, service, packaging, and support moving as one."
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
                className="gradient-border rounded-[2rem] bg-white/[0.045] p-6 backdrop-blur-xl"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <benefit.icon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{benefit.copy}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
