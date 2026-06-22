"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PackageCheck } from "lucide-react";
import { PremiumButton } from "@/components/premium-button";
import { Badge } from "@/components/ui/badge";
import { AnimatedSection } from "@/components/animated-section";

export function PremiumBanner() {
  return (
    <AnimatedSection id="journal" className="px-4 py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-surface shadow-soft-xl">
          <Image
            src="https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=1800&q=90"
            alt="Premium Webaac delivery experience"
            width={1800}
            height={900}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-[0.58]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.94),rgba(5,5,5,0.58),rgba(5,5,5,0.25))]" />
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-3xl px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
          >
            <Badge className="border-accent/25 bg-accent/10 text-cyan-100">
              <PackageCheck className="mr-2 size-3.5 text-accent" />
              White-glove launch access
            </Badge>
            <h2 className="mt-7 text-balance text-5xl font-semibold leading-[0.98] text-white sm:text-6xl lg:text-7xl">
              Delivered like an object worth waiting for.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
              Reserve limited production devices with concierge onboarding, priority replacement, and private hardware briefings.
            </p>
            <div className="mt-9">
              <PremiumButton variant="accent" size="lg">
                Reserve access
                <ArrowRight className="size-4" />
              </PremiumButton>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
