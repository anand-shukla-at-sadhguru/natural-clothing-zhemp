"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import {
    Search,
    User,
    ShoppingBag,
    Menu,
    X,
    ChevronDown,
} from "lucide-react";

export default function Navbar() {
    const { itemCount, toggleCart } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? "bg-warm-white/95 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
                        : "bg-transparent"
                    }`}
            >
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex h-20 items-center justify-between">
                        {/* Left: Nav Links (Desktop) */}
                        <div className="hidden lg:flex items-center gap-8">
                            {/* Shop Dropdown */}
                            <div
                                className="relative"
                                onMouseEnter={() => setShopDropdownOpen(true)}
                                onMouseLeave={() => setShopDropdownOpen(false)}
                            >
                                <Link
                                    href="/shop"
                                    className={`flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${scrolled
                                            ? "text-charcoal hover:text-sage-dark"
                                            : "text-charcoal/80 hover:text-charcoal"
                                        }`}
                                >
                                    Shop
                                    <ChevronDown
                                        size={14}
                                        className={`transition-transform duration-300 ${shopDropdownOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </Link>

                                {/* Dropdown */}
                                <div
                                    className={`absolute top-full left-0 mt-2 w-56 rounded-lg bg-white shadow-xl border border-linen/50 py-3 transition-all duration-300 ${shopDropdownOpen
                                            ? "opacity-100 translate-y-0 pointer-events-auto"
                                            : "opacity-0 -translate-y-2 pointer-events-none"
                                        }`}
                                >
                                    <Link
                                        href="/shop?category=tops"
                                        className="block px-5 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-cream/50 transition-colors"
                                    >
                                        Tops
                                    </Link>
                                    <Link
                                        href="/shop?category=bottoms"
                                        className="block px-5 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-cream/50 transition-colors"
                                    >
                                        Bottoms
                                    </Link>
                                    <Link
                                        href="/shop?category=outerwear"
                                        className="block px-5 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-cream/50 transition-colors"
                                    >
                                        Outerwear
                                    </Link>
                                    <Link
                                        href="/shop?category=dresses"
                                        className="block px-5 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-cream/50 transition-colors"
                                    >
                                        Dresses
                                    </Link>
                                    <Link
                                        href="/shop?category=accessories"
                                        className="block px-5 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-cream/50 transition-colors"
                                    >
                                        Accessories
                                    </Link>
                                    <div className="mx-4 my-2 h-px bg-linen" />
                                    <Link
                                        href="/shop"
                                        className="block px-5 py-2.5 text-sm font-medium text-sage-dark hover:text-charcoal transition-colors"
                                    >
                                        View All →
                                    </Link>
                                </div>
                            </div>

                            <Link
                                href="/collections"
                                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                Collections
                            </Link>
                            <Link
                                href="/mission"
                                className={`text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                The Mission
                            </Link>
                        </div>

                        {/* Center: Logo */}
                        <Link href="/" className="flex items-center">
                            <h1
                                className={`font-heading text-3xl font-bold tracking-[0.15em] transition-colors duration-300 ${scrolled ? "text-charcoal" : "text-charcoal"
                                    }`}
                            >
                                ISHA
                            </h1>
                        </Link>

                        {/* Right: Icons */}
                        <div className="flex items-center gap-5">
                            <button
                                aria-label="Search"
                                className={`hidden sm:block transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                <Search size={20} strokeWidth={1.5} />
                            </button>

                            <Link
                                href="/about"
                                className={`hidden lg:flex text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                About
                            </Link>

                            <button
                                aria-label="Account"
                                className={`hidden sm:block transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                <User size={20} strokeWidth={1.5} />
                            </button>

                            <button
                                aria-label="Shopping cart"
                                onClick={toggleCart}
                                className={`relative transition-colors duration-300 ${scrolled
                                        ? "text-charcoal hover:text-sage-dark"
                                        : "text-charcoal/80 hover:text-charcoal"
                                    }`}
                            >
                                <ShoppingBag size={20} strokeWidth={1.5} />
                                {itemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-sage text-[10px] font-bold text-white animate-scale-in">
                                        {itemCount}
                                    </span>
                                )}
                            </button>

                            {/* Mobile Menu Toggle */}
                            <button
                                aria-label="Toggle menu"
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="lg:hidden text-charcoal"
                            >
                                {mobileOpen ? (
                                    <X size={24} strokeWidth={1.5} />
                                ) : (
                                    <Menu size={24} strokeWidth={1.5} />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-40 transition-all duration-500 lg:hidden ${mobileOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-charcoal/30 backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />

                {/* Panel */}
                <div
                    className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-warm-white shadow-2xl transition-transform duration-500 ease-out ${mobileOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    <div className="flex flex-col h-full pt-24 px-8 pb-8">
                        <nav className="flex flex-col gap-1">
                            {[
                                { href: "/shop", label: "Shop" },
                                { href: "/collections", label: "Collections" },
                                { href: "/mission", label: "The Mission" },
                                { href: "/about", label: "About Us" },
                            ].map((item, i) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="py-4 text-2xl font-heading font-semibold text-charcoal hover:text-sage-dark transition-colors border-b border-linen/50"
                                    style={{ animationDelay: `${i * 0.1}s` }}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-auto flex items-center gap-6 pt-8 border-t border-linen">
                            <button className="text-charcoal/60 hover:text-charcoal transition-colors">
                                <Search size={22} strokeWidth={1.5} />
                            </button>
                            <button className="text-charcoal/60 hover:text-charcoal transition-colors">
                                <User size={22} strokeWidth={1.5} />
                            </button>
                            <button
                                onClick={() => {
                                    setMobileOpen(false);
                                    toggleCart();
                                }}
                                className="relative text-charcoal/60 hover:text-charcoal transition-colors"
                            >
                                <ShoppingBag size={22} strokeWidth={1.5} />
                                {itemCount > 0 && (
                                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-sage text-[10px] font-bold text-white">
                                        {itemCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
