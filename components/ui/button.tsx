import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "premium-focus inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#111111] text-white shadow-[0_18px_55px_rgba(17,17,17,0.18)] hover:-translate-y-0.5 hover:bg-black",
        accent:
          "bg-accent text-[#111111] shadow-[0_18px_60px_rgba(185,155,107,0.28)] hover:-translate-y-0.5 hover:bg-[#d0b887]",
        glass:
          "border border-black/10 bg-white/55 text-[#111111] backdrop-blur-2xl hover:-translate-y-0.5 hover:border-accent/50 hover:bg-white/80",
        ghost: "text-zinc-600 hover:bg-black/[0.04] hover:text-black",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
