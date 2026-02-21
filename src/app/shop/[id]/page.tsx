"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { getProductById, getBestSellers } from "@/lib/data";
import {
    ChevronDown,
    ChevronUp,
    Minus,
    Plus,
    ShoppingBag,
    Truck,
    Star,
    ArrowLeft,
} from "lucide-react";

export default function ProductDetailPage() {
    const params = useParams();
    const productId = params.id as string;
    const product = getProductById(productId);
    const { addItem } = useCart();

    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [openAccordion, setOpenAccordion] = useState<string | null>("fabric");

    if (!product) {
        return (
            <div className="pt-20 min-h-screen flex items-center justify-center bg-warm-white">
                <div className="text-center">
                    <h1 className="font-heading text-2xl text-charcoal mb-4">
                        Product not found
                    </h1>
                    <Link
                        href="/shop"
                        className="text-sage hover:text-sage-dark transition-colors"
                    >
                        ← Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        const size = selectedSize || product.sizes[0];
        const color = selectedColor || product.colors[0];
        addItem(product, size, color, quantity);
    };

    const relatedProducts = getBestSellers()
        .filter((p) => p.id !== product.id)
        .slice(0, 4);

    const toggleAccordion = (id: string) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const reviews = [
        {
            name: "Sarah M.",
            rating: 5,
            text: "The quality is unmatched. You can truly feel the difference natural fibers make. This has become my absolute favorite piece.",
            date: "2 weeks ago",
        },
        {
            name: "James K.",
            rating: 5,
            text: "Worth every penny. The craftsmanship is impeccable and the fabric gets softer with each wash. Exactly as described.",
            date: "1 month ago",
        },
        {
            name: "Priya R.",
            rating: 4,
            text: "Beautiful piece, runs slightly large but the fabric quality is exceptional. I appreciate the transparent sourcing information.",
            date: "1 month ago",
        },
    ];

    return (
        <div className="pt-20 bg-warm-white">
            {/* Breadcrumb */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6">
                <nav className="flex items-center gap-2 text-xs text-charcoal/40">
                    <Link href="/" className="hover:text-charcoal transition-colors">
                        Home
                    </Link>
                    <span>/</span>
                    <Link href="/shop" className="hover:text-charcoal transition-colors">
                        Shop
                    </Link>
                    <span>/</span>
                    <span className="text-charcoal/70">{product.name}</span>
                </nav>
            </div>

            {/* Product */}
            <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-20">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="relative overflow-hidden rounded-2xl bg-cream aspect-[3/4]">
                            <img
                                src={product.images[activeImage]}
                                alt={product.name}
                                className="h-full w-full object-cover transition-all duration-500"
                            />
                            {product.badge && (
                                <span
                                    className={`absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider ${product.badge === "Sale"
                                            ? "bg-destructive text-white"
                                            : product.badge === "Premium"
                                                ? "bg-navy text-white"
                                                : "bg-charcoal text-cream"
                                        }`}
                                >
                                    {product.badge}
                                </span>
                            )}
                        </div>

                        {/* Thumbnails */}
                        <div className="flex gap-3">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveImage(i)}
                                    className={`relative w-20 h-24 rounded-lg overflow-hidden transition-all duration-300 ${activeImage === i
                                            ? "ring-2 ring-sage ring-offset-2"
                                            : "opacity-60 hover:opacity-100"
                                        }`}
                                >
                                    <img
                                        src={img}
                                        alt={`${product.name} view ${i + 1}`}
                                        className="h-full w-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="lg:py-8">
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-1 text-xs text-charcoal/40 hover:text-charcoal transition-colors mb-6"
                        >
                            <ArrowLeft size={14} />
                            Back to Shop
                        </Link>

                        <p className="text-xs text-sage uppercase tracking-[0.2em] mb-2">
                            {product.fabric}
                        </p>
                        <h1 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">
                            {product.name}
                        </h1>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-2xl font-heading font-semibold text-charcoal">
                                ${product.price}
                            </span>
                            {product.originalPrice && (
                                <span className="text-lg text-charcoal/40 line-through">
                                    ${product.originalPrice}
                                </span>
                            )}
                        </div>

                        <p className="text-charcoal/60 leading-relaxed mb-8">
                            {product.description}
                        </p>

                        {/* Color Selector */}
                        <div className="mb-6">
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-3">
                                Color — {selectedColor || product.colors[0]}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`px-4 py-2 border rounded-md text-sm transition-all ${(selectedColor || product.colors[0]) === color
                                                ? "border-charcoal text-charcoal font-medium"
                                                : "border-linen text-charcoal/50 hover:border-charcoal/30"
                                            }`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Size Selector */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
                                    Size
                                </h3>
                                <button className="text-xs text-sage hover:text-sage-dark transition-colors underline">
                                    Size Guide
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-14 h-10 border rounded-md text-sm transition-all ${selectedSize === size
                                                ? "border-charcoal text-charcoal font-medium bg-charcoal/5"
                                                : "border-linen text-charcoal/50 hover:border-charcoal/30"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="mb-8">
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50 mb-3">
                                Quantity
                            </h3>
                            <div className="inline-flex items-center border border-linen rounded-md">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-3 text-charcoal/40 hover:text-charcoal transition-colors"
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="px-5 text-sm font-medium text-charcoal min-w-[3rem] text-center">
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-3 text-charcoal/40 hover:text-charcoal transition-colors"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Add to Cart */}
                        <button
                            onClick={handleAddToCart}
                            className="w-full flex items-center justify-center gap-3 py-4 bg-charcoal text-cream font-medium rounded-md hover:bg-charcoal-light transition-all duration-300 hover:shadow-xl text-sm uppercase tracking-wider mb-4"
                        >
                            <ShoppingBag size={18} strokeWidth={1.5} />
                            Add to Bag — ${(product.price * quantity).toFixed(2)}
                        </button>

                        {/* Shipping Note */}
                        <div className="flex items-center gap-2 justify-center text-xs text-charcoal/40 mb-10">
                            <Truck size={14} />
                            <span>Free carbon-neutral shipping on orders $150+</span>
                        </div>

                        {/* Accordions */}
                        <div className="border-t border-linen">
                            {/* Fabric & Care */}
                            <div className="border-b border-linen">
                                <button
                                    onClick={() => toggleAccordion("fabric")}
                                    className="w-full flex items-center justify-between py-5 text-sm font-medium text-charcoal"
                                >
                                    Fabric & Care
                                    {openAccordion === "fabric" ? (
                                        <ChevronUp size={16} className="text-charcoal/40" />
                                    ) : (
                                        <ChevronDown size={16} className="text-charcoal/40" />
                                    )}
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-400 ${openAccordion === "fabric"
                                            ? "max-h-96 opacity-100 pb-5"
                                            : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <p className="text-sm text-charcoal/60 leading-relaxed mb-3">
                                        {product.fabricDetails}
                                    </p>
                                    <p className="text-sm text-charcoal/50 leading-relaxed">
                                        <span className="font-medium text-charcoal/70">Care:</span>{" "}
                                        {product.careInstructions}
                                    </p>
                                </div>
                            </div>

                            {/* Shipping */}
                            <div className="border-b border-linen">
                                <button
                                    onClick={() => toggleAccordion("shipping")}
                                    className="w-full flex items-center justify-between py-5 text-sm font-medium text-charcoal"
                                >
                                    Shipping & Returns
                                    {openAccordion === "shipping" ? (
                                        <ChevronUp size={16} className="text-charcoal/40" />
                                    ) : (
                                        <ChevronDown size={16} className="text-charcoal/40" />
                                    )}
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-400 ${openAccordion === "shipping"
                                            ? "max-h-96 opacity-100 pb-5"
                                            : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="text-sm text-charcoal/60 leading-relaxed space-y-2">
                                        <p>• Free carbon-neutral shipping on orders over $150</p>
                                        <p>• Standard shipping: 5-7 business days</p>
                                        <p>• Express shipping: 2-3 business days (+$15)</p>
                                        <p>• 30-day hassle-free returns in original condition</p>
                                        <p>• All packaging is 100% biodegradable and recyclable</p>
                                    </div>
                                </div>
                            </div>

                            {/* Reviews */}
                            <div>
                                <button
                                    onClick={() => toggleAccordion("reviews")}
                                    className="w-full flex items-center justify-between py-5 text-sm font-medium text-charcoal"
                                >
                                    Customer Reviews (3)
                                    {openAccordion === "reviews" ? (
                                        <ChevronUp size={16} className="text-charcoal/40" />
                                    ) : (
                                        <ChevronDown size={16} className="text-charcoal/40" />
                                    )}
                                </button>
                                <div
                                    className={`overflow-hidden transition-all duration-400 ${openAccordion === "reviews"
                                            ? "max-h-[600px] opacity-100 pb-5"
                                            : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="space-y-6">
                                        {reviews.map((review, i) => (
                                            <div key={i} className="pb-5 border-b border-linen/50 last:border-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="flex">
                                                        {Array.from({ length: 5 }, (_, j) => (
                                                            <Star
                                                                key={j}
                                                                size={14}
                                                                className={
                                                                    j < review.rating
                                                                        ? "fill-sage text-sage"
                                                                        : "text-linen"
                                                                }
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs text-charcoal/40">
                                                        {review.date}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-charcoal/60 leading-relaxed mb-1">
                                                    {review.text}
                                                </p>
                                                <p className="text-xs text-charcoal/40">— {review.name}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-20 pt-16 border-t border-linen">
                        <h2 className="font-heading text-2xl text-charcoal mb-10">
                            You May Also Love
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {relatedProducts.map((p) => (
                                <Link
                                    key={p.id}
                                    href={`/shop/${p.id}`}
                                    className="group"
                                >
                                    <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 bg-cream">
                                        <img
                                            src={p.images[0]}
                                            alt={p.name}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    <p className="text-xs text-sage uppercase tracking-wider mb-0.5">
                                        {p.fabric}
                                    </p>
                                    <h3 className="text-sm text-charcoal group-hover:text-sage-dark transition-colors">
                                        {p.name}
                                    </h3>
                                    <p className="text-sm font-semibold text-charcoal mt-0.5">
                                        ${p.price}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}
