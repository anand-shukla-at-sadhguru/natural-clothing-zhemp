"use client";

import React from "react";
import { useScrollReveal } from "@/lib/animations";
import { AlertTriangle, Leaf } from "lucide-react";

const syntheticIssues = [
    "Sheds microplastics with every wash",
    "Petroleum-based production",
    "Traps heat and odors",
    "Non-biodegradable",
];

const naturalBenefits = [
    "Breathable and temperature-regulating",
    "Biodegradable at end of life",
    "Gets softer with every wash",
    "Kind to sensitive skin",
];

export default function EducationalBanner() {
    const sectionRef = useScrollReveal(0.15);

    return (
        <section
            ref={sectionRef}
            className="scroll-reveal py-24 md:py-32 bg-warm-white"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                        Know Your Fabric
                    </span>
                    <h2 className="font-heading text-headline text-charcoal">
                        Synthetics vs. Naturals
                    </h2>
                    <div className="divider-elegant mx-auto mt-6" />
                </div>

                {/* Split Screen Comparison */}
                <div className="grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-xl">
                    {/* Synthetic Side — Dark/Warning */}
                    <div className="bg-charcoal p-10 md:p-14 relative overflow-hidden group">
                        {/* Subtle pattern overlay */}
                        <div className="absolute inset-0 opacity-5">
                            <div
                                className="h-full w-full"
                                style={{
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)",
                                }}
                            />
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2.5 rounded-full bg-destructive/20">
                                    <AlertTriangle
                                        size={22}
                                        className="text-destructive"
                                    />
                                </div>
                                <h3 className="font-heading text-xl md:text-2xl text-white">
                                    Synthetic Fabrics
                                </h3>
                            </div>

                            <p className="text-white/50 text-sm mb-8 leading-relaxed">
                                Polyester, nylon, and acrylic — materials born from petroleum,
                                designed for profit, not people. Here&apos;s what they don&apos;t tell you:
                            </p>

                            <ul className="space-y-4">
                                {syntheticIssues.map((issue, i) => (
                                    <li key={i} className="flex items-start gap-3 group/item">
                                        <span className="mt-1 h-2 w-2 rounded-full bg-destructive/60 shrink-0 group-hover/item:bg-destructive transition-colors" />
                                        <span className="text-sm text-white/70 group-hover/item:text-white transition-colors">
                                            {issue}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Stat */}
                            <div className="mt-10 pt-8 border-t border-white/10">
                                <div className="text-4xl font-heading font-bold text-destructive/80">
                                    700K+
                                </div>
                                <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                                    Microplastic fibers released per wash load
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Natural Side — Bright/Inviting */}
                    <div className="bg-cream p-10 md:p-14 relative overflow-hidden group">
                        {/* Subtle leaf pattern */}
                        <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
                            <svg viewBox="0 0 200 200" fill="currentColor" className="text-sage w-full h-full">
                                <path d="M100 0C60 40 0 80 0 120s40 80 100 80 100-40 100-80S140 40 100 0z" />
                            </svg>
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2.5 rounded-full bg-sage/15">
                                    <Leaf size={22} className="text-sage-dark" />
                                </div>
                                <h3 className="font-heading text-xl md:text-2xl text-charcoal">
                                    Natural Fibers
                                </h3>
                            </div>

                            <p className="text-charcoal/50 text-sm mb-8 leading-relaxed">
                                Organic cotton, merino wool, hemp, and linen — materials that
                                have clothed humanity for millennia. Nature already perfected them:
                            </p>

                            <ul className="space-y-4">
                                {naturalBenefits.map((benefit, i) => (
                                    <li key={i} className="flex items-start gap-3 group/item">
                                        <span className="mt-1 h-2 w-2 rounded-full bg-sage/60 shrink-0 group-hover/item:bg-sage transition-colors" />
                                        <span className="text-sm text-charcoal/70 group-hover/item:text-charcoal transition-colors">
                                            {benefit}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Stat */}
                            <div className="mt-10 pt-8 border-t border-charcoal/10">
                                <div className="text-4xl font-heading font-bold text-sage-dark">
                                    100%
                                </div>
                                <p className="text-xs text-charcoal/40 mt-1 uppercase tracking-wider">
                                    Biodegradable at end of life
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
