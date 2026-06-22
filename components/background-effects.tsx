"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";

export function BackgroundEffects() {
  const { x, y } = useMousePosition();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute inset-0 bg-grid-lines bg-[size:72px_72px] opacity-[0.13]"
        style={{ y: gridY }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_80%_18%,rgba(255,255,255,0.075),transparent_26%),linear-gradient(180deg,transparent,rgba(5,5,5,0.94)_70%)]" />
      <motion.div
        className="absolute h-[520px] w-[520px] rounded-full bg-accent/10 blur-[120px]"
        animate={{ x: x - 260, y: y - 260 }}
        transition={{ type: "spring", stiffness: 42, damping: 28, mass: 0.7 }}
      />
      <motion.div
        className="absolute left-[-10%] top-[14%] h-[420px] w-[420px] rounded-full bg-accent/15 blur-[140px]"
        animate={{ y: [0, -30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[-8%] h-[460px] w-[460px] rounded-full bg-white/[0.055] blur-[130px]"
        animate={{ y: [0, 34, 0], scale: [1, 0.92, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
