"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PremiumButton } from "@/components/premium-button";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/components/animated-section";

const heroImage =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1800&q=92";

const trustItems = [
  { label: "Free priority delivery", icon: Truck },
  { label: "Carbon-neutral materials", icon: Sparkles },
  { label: "Private launch access", icon: ShieldCheck },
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
            <Badge className="border-accent/30 bg-accent/10 text-cyan-100">
              <Sparkles className="mr-2 size-3.5 text-accent" />
              The future of luxury technology
            </Badge>
          </motion.div>
          <motion.h1
            variants={staggerItem}
            className="mt-7 text-balance text-6xl font-semibold leading-[0.9] tracking-normal text-white sm:text-7xl md:text-8xl lg:text-[9.5rem]"
          >
            Designed for the silent edge.
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl"
          >
            Webaac creates rare connected objects for people who expect their technology to feel precise,
            cinematic, and beautifully quiet.
          </motion.p>
          <motion.div variants={staggerItem} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PremiumButton variant="accent" size="lg" aria-label="Shop Webaac collection">
              Shop collection
              <ArrowRight className="size-4" />
            </PremiumButton>
            <Button variant="glass" size="lg" aria-label="Watch design film">
              <Play className="size-4 fill-white" />
              Watch film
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
            <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_12%,transparent,rgba(5,5,5,0.18)_48%,rgba(5,5,5,0.72)_100%)]" />
            <Image
              src={heroImage}
              alt="Webaac Arc One luxury phone"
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
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Concierge protected</p>
                  <p className="text-xs text-zinc-400">2-year premium care</p>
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
                  <p className="mt-1 text-xs text-zinc-400">Trusted by 24k collectors</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="mx-auto mt-7 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
            {trustItems.map(({ label, icon: Icon }) => (
              <motion.div
                key={label}
                whileHover={{ y: -5, scale: 1.01 }}
                className="glass flex items-center justify-center gap-3 rounded-3xl px-4 py-4 text-sm text-zinc-300"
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
