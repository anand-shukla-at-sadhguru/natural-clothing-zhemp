"use client";

import React from "react";
import Link from "next/link";
import { useScrollReveal, useStaggerReveal } from "@/lib/animations";
import {
    AlertTriangle,
    Leaf,
    Droplets,
    Flame,
    Wind,
    Thermometer,
    CloudRain,
    Shield,
    Heart,
} from "lucide-react";

export default function MissionPage() {
    const heroRef = useScrollReveal(0.1);
    const syntheticRef = useStaggerReveal(0.1);
    const naturalRef = useStaggerReveal(0.1);
    const promiseRef = useScrollReveal(0.1);

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="relative py-28 md:py-40 bg-charcoal overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
                        alt="Sustainable fashion"
                        className="h-full w-full object-cover opacity-20"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 to-charcoal/90" />

                <div
                    ref={heroRef}
                    className="scroll-reveal relative z-10 mx-auto max-w-4xl px-6 text-center"
                >
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-6 block">
                        Our Mission
                    </span>
                    <h1 className="font-heading text-display text-white mb-6">
                        Clothing Should Never Come<br />
                        <span className="italic">at the Cost of Our Planet</span>
                    </h1>
                    <p className="text-white/50 text-body-lg max-w-2xl mx-auto">
                        We believe luxury fashion and environmental responsibility aren&apos;t
                        opposing forces — they&apos;re inseparable. Every fiber we choose, every
                        process we follow, is guided by one principle: nature knows best.
                    </p>
                </div>
            </section>

            {/* The Problem */}
            <section className="py-24 md:py-32 bg-charcoal/95">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-destructive/20 mb-6">
                            <AlertTriangle size={14} className="text-destructive" />
                            <span className="text-xs uppercase tracking-wider text-destructive/80">
                                The Problem No One Talks About
                            </span>
                        </div>
                        <h2 className="font-heading text-headline text-white">
                            The Truth About Synthetics
                        </h2>
                        <p className="mt-4 text-white/40 max-w-2xl mx-auto">
                            Over 60% of all clothing produced globally is made from synthetic
                            materials derived from petroleum. This is the hidden cost of
                            &quot;affordable&quot; fashion.
                        </p>
                    </div>

                    <div ref={syntheticRef} className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Droplets,
                                name: "Polyester",
                                stat: "342 million barrels",
                                statDesc: "of oil used annually to produce polyester",
                                points: [
                                    "Derived from petroleum — a finite fossil fuel",
                                    "Every wash releases 700,000+ microplastic fibers into waterways",
                                    "Takes 200+ years to decompose in landfills",
                                    "Production process is highly energy-intensive and polluting",
                                    "Non-breathable — traps heat, moisture, and odor against your skin",
                                ],
                            },
                            {
                                icon: Flame,
                                name: "Nylon",
                                stat: "N₂O emissions",
                                statDesc: "300x more potent than CO₂",
                                points: [
                                    "Manufacturing releases nitrous oxide, an extremely potent greenhouse gas",
                                    "Production is highly water-intensive and creates toxic wastewater",
                                    "Does not biodegrade — persists in the environment indefinitely",
                                    "Can cause contact dermatitis and skin irritation",
                                    "Highly static-prone, attracting dust, allergens, and pollutants",
                                ],
                            },
                            {
                                icon: Wind,
                                name: "Acrylic",
                                stat: "5x more energy",
                                statDesc: "than natural fiber production",
                                points: [
                                    "Made from acrylonitrile — classified as a possible human carcinogen",
                                    "Extremely flammable and releases toxic hydrogen cyanide fumes when burned",
                                    "Pills rapidly and degrades within months, designed to be disposable",
                                    "Cannot be recycled through conventional means",
                                    "Workers in acrylic production face significant health risks",
                                ],
                            },
                        ].map((item, i) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.name}
                                    className={`scroll-reveal stagger-${i + 1} bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8`}
                                >
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2.5 rounded-xl bg-destructive/10">
                                            <Icon size={22} className="text-destructive/70" />
                                        </div>
                                        <h3 className="font-heading text-xl text-white">
                                            {item.name}
                                        </h3>
                                    </div>
                                    <div className="mb-6 pb-4 border-b border-white/[0.06]">
                                        <div className="text-2xl font-heading font-bold text-destructive/60">
                                            {item.stat}
                                        </div>
                                        <p className="text-xs text-white/30 mt-1">
                                            {item.statDesc}
                                        </p>
                                    </div>
                                    <ul className="space-y-3">
                                        {item.points.map((point, j) => (
                                            <li key={j} className="flex items-start gap-2.5">
                                                <span className="mt-2 h-1 w-1 rounded-full bg-white/20 shrink-0" />
                                                <span className="text-sm text-white/50 leading-relaxed">
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Our Answer */}
            <section className="py-24 md:py-32 bg-cream">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sage/30 mb-6">
                            <Leaf size={14} className="text-sage" />
                            <span className="text-xs uppercase tracking-wider text-sage-dark">
                                Our Answer
                            </span>
                        </div>
                        <h2 className="font-heading text-headline text-charcoal">
                            The Power of Natural Fibers
                        </h2>
                        <p className="mt-4 text-charcoal/50 max-w-2xl mx-auto">
                            We exclusively use materials that have clothed humanity for
                            millennia — time-tested, earth-friendly, and inherently luxurious.
                        </p>
                    </div>

                    <div ref={naturalRef} className="space-y-16">
                        {[
                            {
                                icon: Thermometer,
                                name: "Merino Wool",
                                tagline: "Nature's Climate Control",
                                image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
                                description:
                                    "Ultra-fine merino wool fibers — each just 18.5 microns in diameter — create a natural climate control system. They crimp naturally to trap insulating air pockets, wick moisture vapor away from your body, and resist odor for days. The result? A fiber that keeps you warm in winter, cool in summer, and comfortable always.",
                                benefits: [
                                    "Temperature regulating — adapts to your body and environment",
                                    "Naturally moisture-wicking and quick-drying",
                                    "Odor-resistant — wear for days without washing",
                                    "100% biodegradable — returns to earth at end of life",
                                    "Sourced from certified ethical farms (mulesing-free)",
                                ],
                            },
                            {
                                icon: CloudRain,
                                name: "Organic Cotton",
                                tagline: "Pure Comfort, Zero Compromise",
                                image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
                                description:
                                    "Our GOTS-certified organic cotton is grown without toxic pesticides, synthetic fertilizers, or GMO seeds. The farming communities who grow it protect their soil, their waterways, and their families. The result is cotton that's softer, purer, and hypoallergenic — a direct connection between the health of the earth and the comfort on your skin.",
                                benefits: [
                                    "Extremely soft and breathable from the very first wear",
                                    "Hypoallergenic — perfect for sensitive skin",
                                    "Grown without pesticides, herbicides, or synthetic fertilizers",
                                    "Uses 91% less water than conventional cotton",
                                    "GOTS-certified supply chain from farm to finished garment",
                                ],
                            },
                            {
                                icon: Shield,
                                name: "Hemp",
                                tagline: "Earth's Strongest, Most Sustainable Fiber",
                                image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
                                description:
                                    "Hemp is arguably the most sustainable fiber on the planet. It grows incredibly fast, requires no pesticides or herbicides, uses 75% less water than cotton, and actually improves the soil it grows in through phytoremediation. The resulting fabric is three times stronger than cotton, naturally antimicrobial, and gets softer with every single wash.",
                                benefits: [
                                    "3x stronger than cotton — incredibly durable",
                                    "Gets softer with every wash while maintaining strength",
                                    "Uses 75% less water than conventional cotton to grow",
                                    "Naturally antimicrobial and UV-resistant",
                                    "Regenerative crop — improves soil health as it grows",
                                ],
                            },
                        ].map((material, i) => {
                            const Icon = material.icon;
                            const isReversed = i % 2 !== 0;
                            return (
                                <div
                                    key={material.name}
                                    className={`scroll-reveal stagger-${i + 1} grid md:grid-cols-2 gap-12 items-center`}
                                >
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
                                        <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold uppercase tracking-wider text-charcoal">
                                            {material.tagline}
                                        </div>
                                    </div>

                                    <div className={isReversed ? "md:order-1" : ""}>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-3 rounded-xl bg-sage/10">
                                                <Icon size={24} className="text-sage-dark" />
                                            </div>
                                            <h3 className="font-heading text-2xl md:text-3xl text-charcoal">
                                                {material.name}
                                            </h3>
                                        </div>
                                        <p className="text-charcoal/60 leading-relaxed mb-6">
                                            {material.description}
                                        </p>
                                        <ul className="space-y-3">
                                            {material.benefits.map((b, j) => (
                                                <li key={j} className="flex items-start gap-3">
                                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage shrink-0" />
                                                    <span className="text-sm text-charcoal/70">{b}</span>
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

            {/* Our Promise */}
            <section className="py-24 md:py-32 bg-sage/10">
                <div
                    ref={promiseRef}
                    className="scroll-reveal mx-auto max-w-4xl px-6 text-center"
                >
                    <Heart size={32} className="text-sage mx-auto mb-6" />
                    <h2 className="font-heading text-headline text-charcoal mb-6">
                        Our Promise
                    </h2>
                    <p className="text-charcoal/60 text-body-lg leading-relaxed max-w-2xl mx-auto mb-12">
                        Every ISHA garment is a commitment — to your comfort, to ethical
                        production, and to the health of our planet. We will never use
                        synthetic fibers. We will never compromise on quality. We will always
                        choose nature.
                    </p>
                    <Link
                        href="/shop"
                        className="inline-flex px-10 py-4 bg-charcoal text-cream text-sm font-medium uppercase tracking-wider rounded-md hover:bg-charcoal-light transition-all duration-300 hover:shadow-xl"
                    >
                        Shop Our Collections
                    </Link>
                </div>
            </section>
        </div>
    );
}
