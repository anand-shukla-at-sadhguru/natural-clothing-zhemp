"use client";

import React from "react";
import Link from "next/link";
import { useScrollReveal, useStaggerReveal } from "@/lib/animations";
import { Leaf, Award, Globe, Users, Heart } from "lucide-react";

const values = [
    {
        icon: Leaf,
        title: "100% Natural",
        description:
            "Every fiber in every ISHA garment comes from nature. No polyester, no nylon, no acrylic — ever.",
    },
    {
        icon: Award,
        title: "Uncompromised Quality",
        description:
            "We source the finest natural materials from certified ethical suppliers. Quality you can feel in every stitch.",
    },
    {
        icon: Globe,
        title: "Planet First",
        description:
            "Carbon-neutral shipping, biodegradable packaging, and fabrics that return to the earth at end of life.",
    },
    {
        icon: Users,
        title: "Ethical Production",
        description:
            "Fair wages, safe working conditions, and transparent supply chains from raw material to finished garment.",
    },
];

const milestones = [
    { year: "2022", title: "The Seed", description: "ISHA was founded with a radical idea: luxury fashion made exclusively from natural fibers." },
    { year: "2023", title: "First Collection", description: "Launched our debut collection — 12 pieces, 4 natural fibers, zero synthetics." },
    { year: "2024", title: "Growing Roots", description: "Partnered with certified organic farms across three continents for sustainable sourcing." },
    { year: "2025", title: "Carbon Neutral", description: "Achieved carbon-neutral operations across our entire supply chain and shipping." },
    { year: "2026", title: "The Movement", description: "Growing a community of conscious consumers who refuse to compromise on quality or values." },
];

export default function AboutPage() {
    const heroRef = useScrollReveal(0.1);
    const valuesRef = useStaggerReveal(0.1);
    const timelineRef = useStaggerReveal(0.1);
    const ctaRef = useScrollReveal(0.1);

    return (
        <div className="pt-20">
            {/* Hero */}
            <section className="relative py-28 md:py-40 bg-cream overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-sage/5 translate-x-1/2 -translate-y-1/2 blur-3xl" />

                <div
                    ref={heroRef}
                    className="scroll-reveal relative z-10 mx-auto max-w-4xl px-6 text-center"
                >
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-6 block">
                        About ISHA
                    </span>
                    <h1 className="font-heading text-display text-charcoal mb-6">
                        Fashion That Honors<br />
                        <span className="italic">What Matters</span>
                    </h1>
                    <p className="text-charcoal/50 text-body-lg max-w-2xl mx-auto">
                        ISHA was born from a simple question: why does the fashion industry
                        insist on synthetic materials when nature already provides the
                        finest, most luxurious fibers on Earth?
                    </p>
                </div>
            </section>

            {/* Story */}
            <section className="py-24 md:py-32 bg-warm-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="relative img-zoom rounded-2xl overflow-hidden shadow-xl">
                            <div className="aspect-[4/5]">
                                <img
                                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
                                    alt="ISHA brand story"
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>

                        <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                                Our Story
                            </span>
                            <h2 className="font-heading text-headline text-charcoal mb-6">
                                Born From Conviction
                            </h2>
                            <div className="space-y-4 text-charcoal/60 leading-relaxed">
                                <p>
                                    ISHA began when our founder experienced a severe allergic
                                    reaction to a polyester blend garment. That moment of
                                    discomfort sparked a question that became a mission: why are we
                                    wrapping ourselves in petroleum-derived plastics?
                                </p>
                                <p>
                                    We discovered that over 60% of all clothing produced globally
                                    uses synthetic fibers — materials that shed microplastics,
                                    pollute waterways, and sit in landfills for centuries. We knew
                                    there had to be a better way.
                                </p>
                                <p>
                                    ISHA is that better way. Every piece we create uses only
                                    organic cotton, merino wool, hemp, or linen — fibers that
                                    breathe, biodegrade, and feel extraordinary against the skin.
                                    This isn&apos;t a trend. It&apos;s a return to what clothing was always
                                    meant to be.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 md:py-32 bg-cream">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                            What We Stand For
                        </span>
                        <h2 className="font-heading text-headline text-charcoal">
                            Our Values
                        </h2>
                        <div className="divider-elegant mx-auto mt-6" />
                    </div>

                    <div ref={valuesRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, i) => {
                            const Icon = value.icon;
                            return (
                                <div
                                    key={value.title}
                                    className={`scroll-reveal stagger-${i + 1} text-center p-8 rounded-2xl bg-warm-white hover-lift`}
                                >
                                    <div className="inline-flex p-4 rounded-2xl bg-sage/10 mb-5">
                                        <Icon size={28} className="text-sage-dark" strokeWidth={1.5} />
                                    </div>
                                    <h3 className="font-heading text-lg text-charcoal mb-3">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-charcoal/50 leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 md:py-32 bg-warm-white">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage mb-4 block">
                            Our Journey
                        </span>
                        <h2 className="font-heading text-headline text-charcoal">
                            Milestones
                        </h2>
                    </div>

                    <div ref={timelineRef} className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-linen md:-translate-x-px" />

                        <div className="space-y-12">
                            {milestones.map((milestone, i) => {
                                const isLeft = i % 2 === 0;
                                return (
                                    <div
                                        key={milestone.year}
                                        className={`scroll-reveal stagger-${Math.min(i + 1, 6)} relative flex items-center gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                                            }`}
                                    >
                                        {/* Dot */}
                                        <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-sage border-4 border-warm-white -translate-x-1/2 z-10" />

                                        {/* Content */}
                                        <div
                                            className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                                                }`}
                                        >
                                            <span className="text-xs font-bold text-sage uppercase tracking-wider">
                                                {milestone.year}
                                            </span>
                                            <h3 className="font-heading text-lg text-charcoal mt-1 mb-2">
                                                {milestone.title}
                                            </h3>
                                            <p className="text-sm text-charcoal/50 leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 md:py-32 bg-sage/10">
                <div
                    ref={ctaRef}
                    className="scroll-reveal mx-auto max-w-4xl px-6 text-center"
                >
                    <Heart size={32} className="text-sage mx-auto mb-6" />
                    <h2 className="font-heading text-headline text-charcoal mb-6">
                        Join the Natural Movement
                    </h2>
                    <p className="text-charcoal/60 text-body-lg leading-relaxed max-w-2xl mx-auto mb-12">
                        Every ISHA purchase is a vote — for natural fibers, for ethical
                        production, for a fashion industry that respects people and planet.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            href="/shop"
                            className="inline-flex justify-center px-10 py-4 bg-charcoal text-cream text-sm font-medium uppercase tracking-wider rounded-md hover:bg-charcoal-light transition-all duration-300 hover:shadow-xl"
                        >
                            Shop Our Collections
                        </Link>
                        <Link
                            href="/mission"
                            className="inline-flex justify-center px-10 py-4 border border-charcoal/20 text-charcoal text-sm font-medium uppercase tracking-wider rounded-md hover:bg-charcoal/5 transition-all duration-300"
                        >
                            Read Our Mission
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
