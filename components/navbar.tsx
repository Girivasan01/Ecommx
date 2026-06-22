"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "New Arrivals", href: "#products" },
  { label: "Women", href: "#collections" },
  { label: "Men", href: "#collections" },
  { label: "Accessories", href: "#collections" },
  { label: "Collections", href: "#collections" },
  { label: "Sale", href: "#products" },
  { label: "Journal", href: "#journal" },
  { label: "About", href: "#design" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 120], [0.72, 0.94]);
  const blur = useTransform(scrollY, [0, 120], [14, 28]);
  const backgroundColor = useMotionTemplate`rgba(255, 255, 255, ${opacity})`;
  const backdropFilter = useMotionTemplate`blur(${blur}px)`;

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.nav
        style={{ backgroundColor, backdropFilter }}
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between rounded-full border border-black/10 bg-surface/80 px-3 shadow-[0_20px_80px_rgba(17,17,17,0.10)] backdrop-blur-2xl md:px-5"
        aria-label="Primary navigation"
      >
        <Link href="#" className="premium-focus flex items-center gap-3 rounded-full">
          <span className="relative flex size-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-[#111111] text-[11px] font-semibold tracking-[-0.02em] text-white">
            VA
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.32em] text-[#111111]">Velora</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="premium-focus group relative rounded-full px-3 py-2 text-sm text-zinc-600 transition-colors hover:text-black xl:px-4"
            >
              {item.label}
              <span className="absolute bottom-1.5 left-4 right-4 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Wishlist">
            <Heart className="size-4" />
          </Button>
          <Button variant="glass" size="sm">
            <ShoppingBag className="size-4" />
            Bag
          </Button>
        </div>

        <Button
          variant="glass"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="mx-auto mt-3 max-w-[1400px] rounded-[28px] border border-black/10 bg-surface/95 p-3 shadow-soft-xl backdrop-blur-2xl lg:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "premium-focus flex rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-black/[0.04] hover:text-black",
                )}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
