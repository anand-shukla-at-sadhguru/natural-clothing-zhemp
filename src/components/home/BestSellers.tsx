"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { useScrollReveal } from "@/lib/animations";
import { useCart } from "@/lib/cart-context";
import { getBestSellers } from "@/lib/data";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";

export default function BestSellers() {
    const sectionRef = useScrollReveal(0.1);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const { addItem } = useCart();
    const bestSellers = getBestSellers();

    const scroll = (direction: "left" | "right") => {
        const container = scrollContainerRef.current;
        if (!container) return;
        const scrollAmount = 340;
        container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    return (
        <section ref={sectionRef} className="scroll-reveal py-24 md:py-32 bg-cream">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                            Most Loved
                        </span>
                        <h2 className="font-heading text-headline text-charcoal">
                            Best Sellers
                        </h2>
                    </div>
                    <div className="hidden sm:flex gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-3 rounded-full border border-linen hover:border-charcoal/20 text-charcoal/40 hover:text-charcoal transition-all duration-300"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-3 rounded-full border border-linen hover:border-charcoal/20 text-charcoal/40 hover:text-charcoal transition-all duration-300"
                            aria-label="Scroll right"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Carousel */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    {/* Left spacer - meticulously calculated to align first card with header text */}
                    {/* Formula: (Container Margin + Container Padding) - Flex Gap */}
                    <div className="shrink-0 w-0 lg:w-[calc(max(0px, (100vw - 80rem) / 2) + 0.5rem)]" />

                    {bestSellers.map((product) => (
                        <div
                            key={product.id}
                            className="shrink-0 w-[300px] sm:w-[320px] snap-start group"
                        >
                            {/* Image */}
                            <Link
                                href={`/shop/${product.id}`}
                                className="block relative overflow-hidden rounded-xl aspect-[3/4] mb-4 bg-linen"
                            >
                                <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Badge */}
                                {product.badge && (
                                    <span
                                        className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${product.badge === "Sale"
                                            ? "bg-destructive text-white"
                                            : product.badge === "Premium"
                                                ? "bg-navy text-white"
                                                : "bg-charcoal text-cream"
                                            }`}
                                    >
                                        {product.badge}
                                    </span>
                                )}

                                {/* Quick Add */}
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        addItem(
                                            product,
                                            product.sizes[1] || product.sizes[0],
                                            product.colors[0]
                                        );
                                    }}
                                    className="absolute bottom-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-sm text-charcoal opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-white shadow-lg"
                                    aria-label={`Add ${product.name} to cart`}
                                >
                                    <ShoppingBag size={18} strokeWidth={1.5} />
                                </button>
                            </Link>

                            {/* Details */}
                            <div>
                                <p className="text-xs text-sage uppercase tracking-wider mb-1">
                                    {product.fabric}
                                </p>
                                <Link href={`/shop/${product.id}`}>
                                    <h3 className="text-sm font-medium text-charcoal group-hover:text-sage-dark transition-colors">
                                        {product.name}
                                    </h3>
                                </Link>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-sm font-semibold text-charcoal">
                                        ${product.price}
                                    </span>
                                    {product.originalPrice && (
                                        <span className="text-sm text-charcoal/40 line-through">
                                            ${product.originalPrice}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Right spacer - matches left spacer for balance */}
                    <div className="shrink-0 w-6 lg:w-[calc(max(0px, (100vw - 80rem) / 2) + 0.5rem)]" />
                </div>
            </div>
            {/* View All */}
            <div className="mt-8 text-center px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/60 hover:text-charcoal transition-colors group"
                    >
                        Shop All Products
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}