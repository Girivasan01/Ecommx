"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PremiumButtonProps = ComponentPropsWithoutRef<typeof Button>;

export function PremiumButton({ children, className, ...props }: PremiumButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.14);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex"
    >
      <Button
        className={cn(
          "group relative isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:translate-x-[-120%] before:bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.35),transparent)] before:transition-transform before:duration-700 hover:before:translate-x-[120%]",
          className,
        )}
        {...props}
      >
        {children}
      </Button>
    </motion.div>
  );
}
