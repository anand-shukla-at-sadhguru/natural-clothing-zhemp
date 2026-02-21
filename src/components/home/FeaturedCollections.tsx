"use client";

import React from "react";
import Link from "next/link";
import { useStaggerReveal } from "@/lib/animations";
import { collections } from "@/lib/data";

export default function FeaturedCollections() {
    const containerRef = useStaggerReveal(0.1);

    // Show first 4 collections
    const featured = collections.slice(0, 4);

    return (
        <section className="py-24 md:py-32 bg-warm-white">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                        Curated For You
                    </span>
                    <h2 className="font-heading text-headline text-charcoal">
                        Our Collections
                    </h2>
                    <div className="divider-elegant mx-auto mt-6" />
                </div>

                {/* Grid */}
                <div
                    ref={containerRef}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                    {featured.map((collection, i) => (
                        <Link
                            key={collection.id}
                            href={`/collections?slug=${collection.slug}`}
                            className={`scroll-reveal stagger-${i + 1} group relative overflow-hidden rounded-2xl aspect-[16/10] hover-lift`}
                        >
                            {/* Image */}
                            <img
                                src={collection.image}
                                alt={collection.name}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                                <span className="text-xs uppercase tracking-[0.2em] text-white/60 mb-2">
                                    {collection.season}
                                </span>
                                <h3 className="font-heading text-2xl md:text-3xl text-white mb-2">
                                    {collection.name}
                                </h3>
                                <p className="text-sm text-white/60 max-w-sm mb-4 line-clamp-2">
                                    {collection.description}
                                </p>
                                <div className="flex items-center gap-2 text-sm font-medium text-white group-hover:gap-3 transition-all duration-300">
                                    <span>Explore Collection</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All */}
                <div className="mt-12 text-center">
                    <Link
                        href="/collections"
                        className="inline-flex items-center gap-2 text-sm font-medium text-charcoal/60 hover:text-charcoal transition-colors group"
                    >
                        View All Collections
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
