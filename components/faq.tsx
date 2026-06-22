"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/data/products";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <AnimatedSection className="px-4 py-24 sm:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="Questions"
            title="Premium, static, and ready to ship."
            description="The experience is intentionally frontend-only: fast to deploy, elegant to browse, and cleanly organized for future expansion."
          />
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="rounded-[1.7rem] border border-white/10 bg-white/[0.045] backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => setOpen(open === index ? -1 : index)}
                  className="premium-focus flex w-full items-center justify-between gap-5 rounded-[1.7rem] px-6 py-5 text-left"
                  aria-expanded={open === index}
                >
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-accent transition-transform duration-300",
                      open === index && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open === index ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-zinc-400">{faq.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
