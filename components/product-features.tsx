"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Feather, Leaf, Shirt, Waves } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

const image =
  "https://images.unsplash.com/photo-1485231183945-fffde7cc051e?auto=format&fit=crop&w=1700&q=92";

const features = [
  { label: "French linen", value: "34%", icon: Waves },
  { label: "Organic cotton", value: "42%", icon: Shirt },
  { label: "Merino wool", value: "16%", icon: Feather },
  { label: "Recycled trims", value: "8%", icon: Leaf },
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
              eyebrow="Materials"
              title="A material language built for quiet confidence."
              description="The season balances fluid linen, compact cotton fleece, wool tailoring, and polished leather into a wardrobe that feels composed without becoming precious."
            />
            <div className="mt-9 grid grid-cols-2 gap-3">
              {features.map((feature) => (
                <motion.div
                  key={feature.label}
                  whileHover={{ y: -5 }}
                  className="rounded-[1.7rem] border border-black/10 bg-white/70 p-5 backdrop-blur-xl"
                >
                  <feature.icon className="size-5 text-accent" />
                  <p className="mt-5 text-2xl font-semibold text-[#111111]">{feature.value}</p>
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
                alt="Velora Atelier material and tailoring editorial"
                width={1500}
                height={1600}
                loading="lazy"
                className="h-[680px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-transparent to-black/10" />
              <div className="glass absolute bottom-6 left-6 right-6 rounded-[1.7rem] p-5">
                <p className="text-sm uppercase tracking-[0.22em] text-accent">Material note</p>
                <p className="mt-2 text-lg font-medium leading-7 text-[#111111]">
                  Garments are cut for ease first, then refined through texture: linen that falls, wool that frames,
                  leather that softens, and cotton that holds its shape.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
