"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export function FloatingAction() {
  return (
    <motion.button
      type="button"
      aria-label="Open shopping bag"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.3, duration: 0.55 }}
      whileHover={{ y: -5, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="premium-focus fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full border border-accent/30 bg-accent text-black shadow-[0_20px_70px_rgba(34,211,238,0.32)]"
    >
      <ShoppingBag className="size-5" />
      <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border border-black bg-white text-[10px] font-bold text-black">
        4
      </span>
    </motion.button>
  );
}
