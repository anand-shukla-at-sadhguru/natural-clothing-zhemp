"use client";

import React from "react";
import Link from "next/link";
import { useScrollReveal } from "@/lib/animations";
import { Instagram, ArrowRight } from "lucide-react";

export default function Footer() {
    const footerRef = useScrollReveal(0.1);

    return (
        <footer ref={footerRef} className="scroll-reveal bg-charcoal text-cream">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                        <div>
                            <h3 className="font-heading text-2xl md:text-3xl text-cream mb-2">
                                Join the Natural Movement
                            </h3>
                            <p className="text-cream/75 text-sm max-w-md">
                                Receive early access to new collections, fabric stories, and
                                exclusive offers — delivered thoughtfully, not relentlessly.
                            </p>
                        </div>
                        <div className="flex w-full lg:w-auto">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 lg:w-80 bg-white/10 border border-white/20 rounded-l-md px-5 py-3.5 text-sm text-cream placeholder:text-cream/50 focus:outline-none focus:border-sage/60 transition-colors"
                            />
                            <button className="px-6 py-3.5 bg-sage hover:bg-sage-dark text-white rounded-r-md transition-colors duration-300 flex items-center gap-2 text-sm font-medium">
                                Subscribe
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Links Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="font-heading text-2xl font-bold text-cream tracking-[0.15em]">
                            ISHA
                        </Link>
                        <p className="mt-4 text-sm text-cream/70 leading-relaxed">
                            Uncompromised luxury,<br />unapologetically natural.
                        </p>
                        <div className="flex gap-4 mt-6">
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="text-cream/65 hover:text-sage transition-colors"
                            >
                                <Instagram size={20} strokeWidth={1.5} />
                            </a>
                            <a
                                href="#"
                                aria-label="Twitter / X"
                                className="text-cream/65 hover:text-sage transition-colors"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4l11.733 16h4.267l-11.733-16z" />
                                    <path d="M4 20l6.768-6.768" />
                                    <path d="M20 4l-6.768 6.768" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                aria-label="Pinterest"
                                className="text-cream/65 hover:text-sage transition-colors"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/90 mb-5">
                            Shop
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { href: "/shop?category=tops", label: "Tops" },
                                { href: "/shop?category=bottoms", label: "Bottoms" },
                                { href: "/shop?category=outerwear", label: "Outerwear" },
                                { href: "/shop?category=dresses", label: "Dresses" },
                                { href: "/shop?category=accessories", label: "Accessories" },
                                { href: "/collections", label: "Collections" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-cream/70 hover:text-cream transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/90 mb-5">
                            Information
                        </h4>
                        <ul className="space-y-3">
                            {[
                                { href: "/mission", label: "Our Mission" },
                                { href: "/about", label: "About Us" },
                                { href: "#", label: "Fabric Care Guide" },
                                { href: "#", label: "Shipping & Returns" },
                                { href: "#", label: "FAQ" },
                                { href: "#", label: "Size Guide" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-cream/70 hover:text-cream transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sustainability */}
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/90 mb-5">
                            Sustainability
                        </h4>
                        <ul className="space-y-3">
                            {[
                                "100% Natural Fibers",
                                "Zero Synthetic Materials",
                                "Ethical Supply Chain",
                                "Carbon Neutral Shipping",
                                "Biodegradable Packaging",
                            ].map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sage/60 shrink-0" />
                                    <span className="text-sm text-cream/70">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/15">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-cream/55">
                        © 2026 ISHA. All rights reserved. Sustainably made with ♥
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-cream/55 hover:text-cream/80 transition-colors">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-xs text-cream/55 hover:text-cream/80 transition-colors">
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
