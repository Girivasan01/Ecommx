"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { PremiumButton } from "@/components/premium-button";

export function Newsletter() {
  return (
    <AnimatedSection className="px-4 pb-24 sm:pb-32">
      <div className="container">
        <motion.div
          whileHover={{ scale: 1.005 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-card px-6 py-16 shadow-glow sm:px-10 lg:px-16"
        >
          <div className="absolute left-1/2 top-0 h-64 w-[780px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-accent">
              <Mail className="size-6" />
            </div>
            <h2 className="mt-7 text-balance text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Enter the private release list.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
              Receive launch notes, limited colorways, and early access windows from the Webaac design studio.
            </p>
            <form className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-[1.4rem] border border-white/10 bg-black/35 p-2 backdrop-blur-xl sm:flex-row">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                className="premium-focus min-h-12 flex-1 rounded-[1rem] border border-transparent bg-transparent px-4 text-white placeholder:text-zinc-600"
              />
              <PremiumButton type="submit" variant="accent" className="min-h-12">
                Join
                <ArrowRight className="size-4" />
              </PremiumButton>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
