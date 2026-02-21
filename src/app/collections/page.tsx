"use client";

import React from "react";
import Link from "next/link";
import { useStaggerReveal } from "@/lib/animations";
import { collections } from "@/lib/data";

export default function CollectionsPage() {
    const containerRef = useStaggerReveal(0.1);

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="py-20 md:py-28 bg-cream">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                        Explore
                    </span>
                    <h1 className="font-heading text-display text-charcoal">
                        Our Collections
                    </h1>
                    <p className="mt-4 text-charcoal/50 max-w-lg mx-auto text-body-lg">
                        Thoughtfully curated capsules, organized by season and
                        fiber — because what touches your skin matters.
                    </p>
                    <div className="divider-elegant mx-auto mt-6" />
                </div>
            </section>

            {/* By Season */}
            <section className="py-20 bg-warm-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <h2 className="font-heading text-2xl text-charcoal mb-10">
                        By Season
                    </h2>
                    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {collections.map((collection, i) => (
                            <Link
                                key={collection.id}
                                href={`/shop?season=${collection.season}`}
                                className={`scroll-reveal stagger-${Math.min(i + 1, 6)} group relative overflow-hidden rounded-2xl aspect-[4/5] hover-lift`}
                            >
                                <img
                                    src={collection.image}
                                    alt={collection.name}
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
                                <div className="absolute inset-0 flex flex-col justify-end p-8">
                                    <span className="text-xs uppercase tracking-[0.2em] text-white/50 mb-2">
                                        {collection.season}
                                    </span>
                                    <h3 className="font-heading text-2xl text-white mb-2">
                                        {collection.name}
                                    </h3>
                                    <p className="text-sm text-white/60 mb-4 line-clamp-2">
                                        {collection.description}
                                    </p>
                                    <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:gap-3 transition-all duration-300">
                                        <span>Shop Now</span>
                                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
