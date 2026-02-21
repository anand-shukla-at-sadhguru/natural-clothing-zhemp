"use client";

import React from "react";
import { useStaggerReveal } from "@/lib/animations";
import { Thermometer, CloudRain, Shield } from "lucide-react";

const materials = [
    {
        name: "Merino Wool",
        icon: Thermometer,
        tagline: "Nature's Climate Control",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
        benefits: [
            "Temperature regulating — warm in winter, cool in summer",
            "Naturally moisture-wicking and odor-resistant",
            "100% biodegradable at end of life",
            "Perfect for layering in any season",
        ],
        description:
            "Merino wool fibers are so fine they feel like silk against your skin. Each fiber is a marvel of natural engineering — crimped to trap air for insulation, yet breathable enough for year-round wear.",
    },
    {
        name: "Organic Cotton",
        icon: CloudRain,
        tagline: "Pure Comfort, Zero Compromise",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&q=80",
        benefits: [
            "Extremely soft and breathable from day one",
            "Hypoallergenic — gentle on sensitive skin",
            "Grown without pesticides or synthetic fertilizers",
            "GOTS-certified ethical production",
        ],
        description:
            "Our organic cotton is grown by farming communities who protect their soil, their water, and their families. The result? Cotton that's softer, purer, and tells a story of integrity.",
    },
    {
        name: "Hemp",
        icon: Shield,
        tagline: "Earth's Strongest Fiber",
        image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80",
        benefits: [
            "Incredibly durable — gets softer with every wash",
            "Uses 75% less water than conventional cotton",
            "Naturally antimicrobial and UV-resistant",
            "Grows without pesticides or herbicides",
        ],
        description:
            "Hemp is a regenerative crop that actually improves the soil it grows in. The resulting fabric is three times stronger than cotton, naturally resistant to mold, and becomes your favorite piece within days.",
    },
];

export default function NatureSection() {
    const containerRef = useStaggerReveal(0.1);

    return (
        <section className="py-24 md:py-32 bg-cream relative overflow-hidden">
            {/* Subtle organic background shape */}
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-sage/5 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-earth/5 translate-x-1/2 translate-y-1/2 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-20">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                        Our Materials
                    </span>
                    <h2 className="font-heading text-headline text-charcoal">
                        The Power of Nature
                    </h2>
                    <p className="mt-4 text-charcoal/50 max-w-2xl mx-auto text-body-lg">
                        Every ISHA piece is crafted from fibers that have been trusted for
                        millennia. We don&apos;t innovate away from nature — we honor it.
                    </p>
                    <div className="divider-elegant mx-auto mt-8" />
                </div>

                {/* Material Cards */}
                <div ref={containerRef} className="space-y-20">
                    {materials.map((material, i) => {
                        const Icon = material.icon;
                        const isReversed = i % 2 !== 0;

                        return (
                            <div
                                key={material.name}
                                className={`scroll-reveal stagger-${i + 1} grid md:grid-cols-2 gap-12 items-center`}
                            >
                                {/* Image */}
                                <div
                                    className={`relative img-zoom rounded-2xl overflow-hidden shadow-xl ${isReversed ? "md:order-2" : ""
                                        }`}
                                >
                                    <div className="aspect-[4/3]">
                                        <img
                                            src={material.image}
                                            alt={material.name}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    {/* Badge */}
                                    <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold uppercase tracking-wider text-charcoal">
                                        {material.tagline}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={isReversed ? "md:order-1" : ""}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-3 rounded-xl bg-sage/10">
                                            <Icon size={24} className="text-sage-dark" />
                                        </div>
                                        <h3 className="font-heading text-2xl md:text-3xl text-charcoal">
                                            {material.name}
                                        </h3>
                                    </div>

                                    <p className="text-charcoal/60 leading-relaxed mb-8">
                                        {material.description}
                                    </p>

                                    <ul className="space-y-3">
                                        {material.benefits.map((benefit, j) => (
                                            <li key={j} className="flex items-start gap-3">
                                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage shrink-0" />
                                                <span className="text-sm text-charcoal/70">
                                                    {benefit}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
