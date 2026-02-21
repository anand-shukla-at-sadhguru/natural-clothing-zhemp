"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { products, categories } from "@/lib/data";
import { ShoppingBag, SlidersHorizontal, X } from "lucide-react";

const seasons = ["All-Season", "Summer", "Winter"];
const fabrics = ["Organic Cotton", "Hemp", "Merino Wool", "Linen", "Wool & Cashmere", "Hemp & Linen"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export default function ShopPage() {
    const { addItem } = useCart();
    const [showFilters, setShowFilters] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [activeSeason, setActiveSeason] = useState<string | null>(null);
    const [activeFabric, setActiveFabric] = useState<string | null>(null);

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            if (activeCategory && p.category !== activeCategory) return false;
            if (activeSeason && p.season !== activeSeason && p.season !== "All-Season") return false;
            if (activeFabric && p.fabric !== activeFabric) return false;
            return true;
        });
    }, [activeCategory, activeSeason, activeFabric]);

    const hasActiveFilters = activeCategory || activeSeason || activeFabric;

    const clearFilters = () => {
        setActiveCategory(null);
        setActiveSeason(null);
        setActiveFabric(null);
    };

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="py-16 md:py-24 bg-cream">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                        The Edit
                    </span>
                    <h1 className="font-heading text-display text-charcoal">Shop</h1>
                    <p className="mt-4 text-charcoal/50 max-w-lg mx-auto">
                        Every piece crafted from 100% natural fibers. Zero synthetics, zero
                        compromise.
                    </p>
                </div>
            </section>

            <section className="py-12 md:py-16 bg-warm-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    {/* Toolbar */}
                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-linen">
                        <p className="text-sm text-charcoal/50">
                            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                        </p>
                        <div className="flex items-center gap-4">
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="text-xs text-sage hover:text-sage-dark transition-colors flex items-center gap-1"
                                >
                                    Clear all <X size={12} />
                                </button>
                            )}
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="flex items-center gap-2 px-4 py-2 border border-linen rounded-md text-sm text-charcoal/70 hover:border-charcoal/20 transition-colors"
                            >
                                <SlidersHorizontal size={16} />
                                Filters
                            </button>
                        </div>
                    </div>

                    <div className="flex gap-10">
                        {/* Filter Sidebar */}
                        <aside
                            className={`shrink-0 transition-all duration-500 overflow-hidden ${showFilters ? "w-64 opacity-100" : "w-0 opacity-0"
                                }`}
                        >
                            <div className="w-64 space-y-8">
                                {/* Category */}
                                <div>
                                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-4">
                                        Category
                                    </h3>
                                    <div className="space-y-2">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() =>
                                                    setActiveCategory(
                                                        activeCategory === cat.slug ? null : cat.slug
                                                    )
                                                }
                                                className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${activeCategory === cat.slug
                                                        ? "bg-sage/10 text-sage-dark font-medium"
                                                        : "text-charcoal/60 hover:bg-cream"
                                                    }`}
                                            >
                                                {cat.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Season */}
                                <div>
                                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-4">
                                        Season
                                    </h3>
                                    <div className="space-y-2">
                                        {seasons.map((season) => (
                                            <button
                                                key={season}
                                                onClick={() =>
                                                    setActiveSeason(
                                                        activeSeason === season ? null : season
                                                    )
                                                }
                                                className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${activeSeason === season
                                                        ? "bg-sage/10 text-sage-dark font-medium"
                                                        : "text-charcoal/60 hover:bg-cream"
                                                    }`}
                                            >
                                                {season}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Fabric */}
                                <div>
                                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-4">
                                        Fabric
                                    </h3>
                                    <div className="space-y-2">
                                        {fabrics.map((fabric) => (
                                            <button
                                                key={fabric}
                                                onClick={() =>
                                                    setActiveFabric(
                                                        activeFabric === fabric ? null : fabric
                                                    )
                                                }
                                                className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${activeFabric === fabric
                                                        ? "bg-sage/10 text-sage-dark font-medium"
                                                        : "text-charcoal/60 hover:bg-cream"
                                                    }`}
                                            >
                                                {fabric}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Sizes */}
                                <div>
                                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-4">
                                        Size
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {sizes.map((size) => (
                                            <button
                                                key={size}
                                                className="px-3 py-1.5 border border-linen rounded-md text-xs text-charcoal/60 hover:border-charcoal/30 hover:text-charcoal transition-all"
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Product Grid */}
                        <div className="flex-1">
                            {filteredProducts.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-charcoal/40 text-lg font-heading">
                                        No products match your filters
                                    </p>
                                    <button
                                        onClick={clearFilters}
                                        className="mt-4 text-sm text-sage hover:text-sage-dark transition-colors"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                                    {filteredProducts.map((product) => (
                                        <div key={product.id} className="group">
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

                                            {/* Color Swatches */}
                                            <div className="flex gap-1.5 mt-2">
                                                {product.colors.slice(0, 4).map((color) => (
                                                    <span
                                                        key={color}
                                                        className="text-[10px] text-charcoal/40 border border-linen rounded px-1.5 py-0.5"
                                                    >
                                                        {color}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
