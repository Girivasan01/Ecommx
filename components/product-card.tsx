"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  index: number;
};

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/80 p-3 shadow-soft-xl backdrop-blur-xl"
    >
      <div className="relative overflow-hidden rounded-[1.55rem] bg-surface">
        <Image
          src={product.image}
          alt={product.title}
          width={900}
          height={760}
          loading="lazy"
          className="h-[330px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <Badge className="absolute left-4 top-4 border-accent/25 bg-black/35 text-cyan-100">
          {product.tag}
        </Badge>
        <Button
          variant="glass"
          size="icon"
          aria-label={`Add ${product.title} to wishlist`}
          className="absolute right-4 top-4 bg-black/35"
        >
          <Heart className="size-4" />
        </Button>
      </div>

      <div className="px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-accent">{product.category}</p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-white">{product.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{product.subtitle}</p>
          </div>
          <p className="text-lg font-semibold text-white">{product.price}</p>
        </div>
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-zinc-400">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Star className="size-4 fill-accent text-accent" />
            <span>{product.rating}</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-500">{product.reviews} reviews</span>
          </div>
          <Button variant="accent" size="sm" aria-label={`Add ${product.title} to cart`}>
            <Plus className="size-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
