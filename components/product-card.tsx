"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, Minus, Plus, ShoppingBag, Star, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index: number;
};

export function ProductCard({ product, index }: ProductCardProps) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addToBag = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 34, filter: "blur(14px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ delay: index * 0.08, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -10 }}
        className="group relative overflow-hidden rounded-[2rem] border border-black/10 bg-white/75 p-3 shadow-soft-xl backdrop-blur-xl"
      >
        <div className="relative overflow-hidden rounded-[1.55rem] bg-card">
          <Image
            src={product.image}
            alt={product.title}
            width={900}
            height={1000}
            loading="lazy"
            className="h-[380px] w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
          />
          <Image
            src={product.hoverImage}
            alt={`${product.title} alternate styling`}
            width={900}
            height={1000}
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-transparent to-transparent" />
          <Badge className="absolute left-4 top-4 border-white/50 bg-white/70 text-[#111111]">
            {product.tag}
          </Badge>
          <Button
            variant="glass"
            size="icon"
            aria-label={`${wishlisted ? "Remove" : "Add"} ${product.title} wishlist`}
            onClick={() => setWishlisted((value) => !value)}
            className="absolute right-4 top-4 bg-white/70"
          >
            <Heart className={cn("size-4", wishlisted && "fill-[#111111]")} />
          </Button>
          <div className="absolute bottom-4 left-4 right-4 flex translate-y-5 gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Button variant="default" className="flex-1" onClick={() => setQuickViewOpen(true)}>
              Quick view
            </Button>
            <Button variant="accent" size="icon" aria-label={`Add ${product.title} to bag`} onClick={addToBag}>
              {added ? <Check className="size-4" /> : <ShoppingBag className="size-4" />}
            </Button>
          </div>
        </div>

        <div className="px-2 pb-2 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-accent">{product.category}</p>
              <h3 className="mt-2 text-2xl font-medium leading-tight text-[#111111]">{product.title}</h3>
              <p className="mt-1 text-sm text-zinc-500">{product.subtitle}</p>
            </div>
            <div className="text-right">
              {product.compareAt ? <p className="text-sm text-zinc-400 line-through">{product.compareAt}</p> : null}
              <p className="text-lg font-semibold text-[#111111]">{product.price}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="size-4 rounded-full border border-black/15"
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
              {product.sizes.slice(0, 4).join(" ")}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-zinc-600">
              <Star className="size-4 fill-accent text-accent" />
              <span>{product.rating}</span>
              <span className="text-zinc-300">/</span>
              <span>{product.reviews} reviews</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setQuickViewOpen(true)}>
              Details
            </Button>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {quickViewOpen ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-black/35 p-3 backdrop-blur-sm sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${product.title} quick view`}
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.32 }}
              className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] bg-[#FAFAF8] p-3 shadow-[0_30px_120px_rgba(0,0,0,0.28)]"
            >
              <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
                <div className="grid gap-3 sm:grid-cols-2">
                  {product.images.map((image) => (
                    <Image
                      key={image}
                      src={image}
                      alt={product.title}
                      width={900}
                      height={1100}
                      className="h-[420px] w-full rounded-[1.4rem] object-cover"
                    />
                  ))}
                </div>
                <div className="relative rounded-[1.5rem] border border-black/10 bg-white p-6">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Close quick view"
                    onClick={() => setQuickViewOpen(false)}
                    className="absolute right-4 top-4"
                  >
                    <X className="size-4" />
                  </Button>
                  <Badge>{product.tag}</Badge>
                  <h3 className="mt-6 text-4xl font-medium leading-tight text-[#111111]">{product.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-accent">{product.subtitle}</p>
                  <p className="mt-5 text-sm leading-7 text-zinc-600">{product.description}</p>
                  <div className="mt-6 flex items-end gap-3">
                    <p className="text-3xl font-semibold text-[#111111]">{product.price}</p>
                    {product.compareAt ? <p className="pb-1 text-sm text-zinc-400 line-through">{product.compareAt}</p> : null}
                  </div>
                  <p className="mt-2 text-sm text-zinc-500">{product.stock}. Ships in 2-4 business days.</p>

                  <div className="mt-7">
                    <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Color: {selectedColor}</p>
                    <div className="mt-3 flex gap-2">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          aria-label={`Select ${color.name}`}
                          onClick={() => setSelectedColor(color.name)}
                          className={cn(
                            "premium-focus size-9 rounded-full border p-1",
                            selectedColor === color.name ? "border-black" : "border-black/15",
                          )}
                        >
                          <span className="block size-full rounded-full" style={{ backgroundColor: color.value }} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Size</p>
                    <div className="mt-3 grid grid-cols-5 gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={cn(
                            "premium-focus rounded-full border px-3 py-2 text-sm transition-colors",
                            selectedSize === size
                              ? "border-black bg-black text-white"
                              : "border-black/10 bg-white text-zinc-700 hover:border-black/30",
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between rounded-full border border-black/10 p-2">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">
                      <Minus className="size-4" />
                    </Button>
                    <span className="text-sm font-medium text-[#111111]">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">
                      <Plus className="size-4" />
                    </Button>
                  </div>

                  <Button variant="default" size="lg" className="mt-5 w-full" onClick={addToBag}>
                    {added ? "Added to bag" : "Add to bag"}
                    <ShoppingBag className="size-4" />
                  </Button>
                  <div className="mt-6 grid gap-3 border-t border-black/10 pt-5 text-sm text-zinc-600">
                    <p><span className="font-medium text-[#111111]">Material:</span> {product.material}</p>
                    <p><span className="font-medium text-[#111111]">Care:</span> {product.care}</p>
                    <p><span className="font-medium text-[#111111]">Details:</span> {product.specs.join(", ")}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
