"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Fingerprint, RadioTower, ScanLine } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const image =
  "https://images.unsplash.com/photo-1603891128711-11b4b03bb138?auto=format&fit=crop&w=1700&q=92";

const features = [
  { label: "Neural silicon", value: "38 TOPS", icon: Cpu },
  { label: "Identity enclave", value: "On-device", icon: Fingerprint },
  { label: "Spatial mesh", value: "UWB + 5G", icon: RadioTower },
  { label: "Optic engine", value: "48MP Pro", icon: ScanLine },
];

export function ProductFeatures() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0.2, 0.75], [80, -80]);

  return (
    <AnimatedSection className="px-4 py-24 sm:py-32">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Arc One"
              title="A phone designed like a piece of architecture."
              description="The flagship Arc One pairs ceramic tactility with a luminous display, private intelligence, and a camera system tuned for cinematic depth."
            />
            <div className="mt-9 grid grid-cols-2 gap-3">
              {features.map((feature) => (
                <motion.div
                  key={feature.label}
                  whileHover={{ y: -5 }}
                  className="rounded-[1.7rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl"
                >
                  <feature.icon className="size-5 text-accent" />
                  <p className="mt-5 text-2xl font-semibold text-white">{feature.value}</p>
                  <p className="mt-1 text-sm text-zinc-500">{feature.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div style={{ y }} className="relative">
            <div className="absolute -inset-8 rounded-full bg-accent/10 blur-[80px]" />
            <div className="gradient-border relative overflow-hidden rounded-[2.5rem] bg-card shadow-glow">
              <Image
                src={image}
                alt="Webaac Arc One detail"
                width={1500}
                height={1600}
                loading="lazy"
                className="h-[680px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/20" />
              <div className="glass absolute bottom-6 left-6 right-6 rounded-[1.7rem] p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-accent">Material note</p>
                <p className="mt-2 text-lg font-medium leading-7 text-white">
                  Vapor-polished ceramic, matte titanium rails, and a display laminated to feel impossibly close.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
