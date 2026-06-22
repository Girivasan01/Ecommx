"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Gem, Leaf, Ruler, Sparkles, Star, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PremiumButton } from "@/components/premium-button";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/components/animated-section";

const heroImage =
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=92";

const trustItems = [
  { label: "Free priority delivery", icon: Truck },
  { label: "Ethically produced", icon: Leaf },
  { label: "Complimentary tailoring", icon: Ruler },
];

export function Hero() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 800], [0, 130]);
  const glowScale = useTransform(scrollY, [0, 700], [1, 0.78]);

  return (
    <section className="relative z-10 min-h-screen overflow-hidden px-4 pb-20 pt-32 sm:pt-36 lg:pt-40">
      <motion.div
        style={{ scale: glowScale }}
        className="absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[140px]"
        aria-hidden="true"
      />
      <div className="container relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-6xl text-center"
        >
          <motion.div variants={staggerItem}>
            <Badge className="border-accent/40 bg-accent/10 text-[#5B4630]">
              <Sparkles className="mr-2 size-3.5 text-accent" />
              New season atelier launch
            </Badge>
          </motion.div>
          <motion.h1
            variants={staggerItem}
            className="mt-7 text-balance text-6xl font-semibold leading-[0.9] tracking-normal text-[#111111] sm:text-7xl md:text-8xl lg:text-[9.5rem]"
          >
            Designed for everyday icons.
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl"
          >
            Velora Atelier creates modern uniforms in rare fabrics, precise cuts, and a quiet visual language
            made for the city, the studio, and the evening after.
          </motion.p>
          <motion.div variants={staggerItem} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PremiumButton variant="default" size="lg" aria-label="Shop women">
              Shop women
              <ArrowRight className="size-4" />
            </PremiumButton>
            <Button variant="glass" size="lg" aria-label="Discover collection">
              Discover collection
            </Button>
          </motion.div>
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-6xl">
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, y: 70, filter: "blur(22px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.45, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="gradient-border relative overflow-hidden rounded-[2.5rem] bg-card shadow-soft-xl"
          >
            <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(17,17,17,0.02),rgba(17,17,17,0.54))]" />
            <Image
              src={heroImage}
              alt="Velora Atelier editorial fashion campaign"
              width={1800}
              height={1100}
              priority
              className="h-[460px] w-full object-cover object-center sm:h-[620px]"
            />
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="glass absolute left-4 top-4 z-20 rounded-3xl p-4 sm:left-8 sm:top-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <Gem className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Season 04</p>
                  <p className="text-xs text-zinc-600">Tailoring in motion</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.08, duration: 0.7 }}
              className="glass absolute bottom-4 right-4 z-20 rounded-3xl p-4 sm:bottom-8 sm:right-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[0, 1, 2].map((index) => (
                    <span key={index} className="size-8 rounded-full border border-black bg-zinc-200" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">Loved by 24k members</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
            {trustItems.map(({ label, icon: Icon }) => (
              <motion.div
                key={label}
                whileHover={{ y: -5, scale: 1.01 }}
                className="glass flex items-center justify-center gap-3 rounded-3xl px-4 py-4 text-sm text-zinc-700"
              >
                <Icon className="size-4 text-accent" />
                {label}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
