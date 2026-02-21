"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
    const [loaded, setLoaded] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        setLoaded(true);
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className="relative h-screen min-h-[700px] overflow-hidden">
            {/* Background Image with Parallax */}
            <div
                className="absolute inset-0 scale-110"
                style={{ transform: `translateY(${scrollY * 0.3}px) scale(1.1)` }}
            >
                <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80"
                    alt="Premium natural clothing"
                    className="h-full w-full object-cover"
                />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/60" />

            {/* Film Grain */}
            <div className="absolute inset-0 grain-overlay" />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
                {/* Eyebrow */}
                <div
                    className={`mb-6 transition-all duration-1000 delay-200 ${loaded
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-4"
                        }`}
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-xs font-medium uppercase tracking-[0.25em] text-white/80 backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse" />
                        100% Natural Fibers Only
                    </span>
                </div>

                {/* Headline */}
                <h1
                    className={`font-heading text-display max-w-4xl text-white transition-all duration-1000 delay-400 ${loaded
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-8"
                        }`}
                >
                    Uncompromised Luxury.
                    <br />
                    <span className="italic">Unapologetically Natural.</span>
                </h1>

                {/* Subtitle */}
                <p
                    className={`mt-6 max-w-xl text-body-lg text-white/70 transition-all duration-1000 delay-600 ${loaded
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-6"
                        }`}
                >
                    Premium clothing crafted exclusively from organic cotton, merino wool,
                    hemp, and linen. No synthetics. No compromise. Just nature, perfected.
                </p>

                {/* CTA */}
                <div
                    className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-800 ${loaded
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-6"
                        }`}
                >
                    <Link
                        href="/shop"
                        className="px-10 py-4 bg-white text-charcoal text-sm font-semibold uppercase tracking-wider rounded-md hover:bg-cream transition-all duration-300 hover:shadow-xl hover:shadow-white/10"
                    >
                        Shop the Collections
                    </Link>
                    <Link
                        href="/mission"
                        className="px-10 py-4 border border-white/30 text-white text-sm font-medium uppercase tracking-wider rounded-md hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                    >
                        Our Mission
                    </Link>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-all duration-1000 delay-1000 ${loaded ? "opacity-100" : "opacity-0"
                    }`}
            >
                <div className="flex flex-col items-center gap-2 text-white/40 animate-float">
                    <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
                    <ArrowDown size={16} strokeWidth={1} />
                </div>
            </div>
        </section>
    );
}
