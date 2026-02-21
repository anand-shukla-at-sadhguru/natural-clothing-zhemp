"use client";

import React from "react";
import { useStaggerReveal } from "@/lib/animations";
import { Droplets, Flame, Wind } from "lucide-react";

const synthetics = [
    {
        name: "Polyester",
        icon: Droplets,
        stat: "60%",
        statLabel: "of all clothing worldwide",
        facts: [
            "Made from petroleum — a non-renewable fossil fuel",
            "Sheds up to 700,000 microplastic fibers per wash",
            "Takes 200+ years to decompose in landfills",
            "Production emits 3x more CO₂ than cotton",
        ],
    },
    {
        name: "Nylon",
        icon: Flame,
        stat: "N₂O",
        statLabel: "emissions 300x worse than CO₂",
        facts: [
            "Production releases nitrous oxide, a potent greenhouse gas",
            "Derived from crude oil through energy-intensive processes",
            "Does not breathe — traps moisture and bacteria",
            "Causes skin irritation and allergic reactions",
        ],
    },
    {
        name: "Acrylic",
        icon: Wind,
        stat: "5x",
        statLabel: "more energy than cotton to produce",
        facts: [
            "Made from acrylonitrile, a probable carcinogen",
            "Highly flammable with toxic fumes when burned",
            "Pills rapidly and degrades quickly, creating waste",
            "Static-prone — attracts dust and allergens",
        ],
    },
];

export default function TruthSection() {
    const containerRef = useStaggerReveal(0.1);

    return (
        <section className="py-24 md:py-32 bg-charcoal relative overflow-hidden">
            {/* Background texture */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div
                    className="h-full w-full"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
                    }}
                />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-20">
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-destructive mb-4 block">
                        The Inconvenient Truth
                    </span>
                    <h2 className="font-heading text-headline text-white">
                        The Truth About Synthetics
                    </h2>
                    <p className="mt-4 text-white/70 max-w-2xl mx-auto text-body-lg">
                        The fashion industry wants you to believe synthetic is
                        &quot;innovative.&quot; In reality, it&apos;s cheap, harmful, and built to be
                        disposable.
                    </p>
                    <div className="divider-elegant mx-auto mt-8 !bg-gradient-to-r !from-transparent !via-destructive/40 !to-transparent" />
                </div>

                {/* Cards */}
                <div ref={containerRef} className="grid md:grid-cols-3 gap-8">
                    {synthetics.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.name}
                                className={`scroll-reveal stagger-${i + 1} group relative bg-white/[0.06] backdrop-blur-sm border border-white/[0.12] rounded-2xl p-8 md:p-10 hover:bg-white/[0.10] transition-all duration-500`}
                            >
                                {/* Icon */}
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-3 rounded-xl bg-destructive/15 group-hover:bg-destructive/25 transition-colors">
                                        <Icon
                                            size={24}
                                            className="text-destructive group-hover:text-destructive transition-colors"
                                        />
                                    </div>
                                    <h3 className="font-heading text-xl text-white">
                                        {item.name}
                                    </h3>
                                </div>

                                {/* Stat */}
                                <div className="mb-8 pb-6 border-b border-white/[0.15]">
                                    <div className="text-3xl font-heading font-bold text-destructive/90">
                                        {item.stat}
                                    </div>
                                    <p className="text-xs text-white/60 mt-1 uppercase tracking-wider">
                                        {item.statLabel}
                                    </p>
                                </div>

                                {/* Facts */}
                                <ul className="space-y-3">
                                    {item.facts.map((fact, j) => (
                                        <li key={j} className="flex items-start gap-2.5">
                                            <span className="mt-2 h-1 w-1 rounded-full bg-white/50 shrink-0" />
                                            <span className="text-sm text-white/80 leading-relaxed">
                                                {fact}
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
    );
}
