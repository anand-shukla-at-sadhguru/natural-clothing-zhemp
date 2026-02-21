"use client";

import React from "react";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { X, Plus, Minus, Leaf, ShoppingBag } from "lucide-react";

export default function CartDrawer() {
    const {
        items,
        isOpen,
        closeCart,
        removeItem,
        updateQuantity,
        subtotal,
        itemCount,
    } = useCart();

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[60] cart-overlay transition-opacity duration-400 ${isOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }`}
                onClick={closeCart}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-warm-white shadow-2xl transition-transform duration-500 ease-out flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-linen">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={20} strokeWidth={1.5} className="text-charcoal" />
                        <h2 className="font-heading text-lg font-semibold text-charcoal">
                            Your Bag
                        </h2>
                        <span className="text-sm text-charcoal/40">
                            ({itemCount} {itemCount === 1 ? "item" : "items"})
                        </span>
                    </div>
                    <button
                        onClick={closeCart}
                        className="p-2 text-charcoal/50 hover:text-charcoal rounded-full hover:bg-linen/50 transition-all duration-300"
                        aria-label="Close cart"
                    >
                        <X size={20} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <ShoppingBag
                                size={48}
                                strokeWidth={1}
                                className="text-linen mb-4"
                            />
                            <p className="font-heading text-lg text-charcoal/60 mb-2">
                                Your bag is empty
                            </p>
                            <p className="text-sm text-charcoal/40 max-w-xs">
                                Explore our collections of naturally crafted clothing — made for
                                you, kind to the earth.
                            </p>
                            <button
                                onClick={closeCart}
                                className="mt-6 px-8 py-3 bg-charcoal text-cream text-sm font-medium rounded-md hover:bg-charcoal-light transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {items.map((item) => (
                                <div
                                    key={`${item.product.id}-${item.size}-${item.color}`}
                                    className="flex gap-4 py-4 border-b border-linen/50 last:border-0 animate-fade-in"
                                >
                                    {/* Image */}
                                    <div className="relative w-20 h-24 rounded-md overflow-hidden bg-cream shrink-0">
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                            sizes="80px"
                                        />
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-medium text-charcoal truncate">
                                            {item.product.name}
                                        </h4>
                                        <p className="text-xs text-charcoal/40 mt-0.5">
                                            {item.color} · {item.size}
                                        </p>
                                        <p className="text-xs text-sage mt-0.5">
                                            {item.product.fabric}
                                        </p>

                                        <div className="flex items-center justify-between mt-3">
                                            {/* Quantity */}
                                            <div className="flex items-center border border-linen rounded-md">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="p-1.5 text-charcoal/40 hover:text-charcoal transition-colors"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="px-3 text-sm font-medium text-charcoal min-w-[2rem] text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.product.id,
                                                            item.size,
                                                            item.color,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="p-1.5 text-charcoal/40 hover:text-charcoal transition-colors"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>

                                            {/* Price */}
                                            <p className="text-sm font-semibold text-charcoal">
                                                ${(item.product.price * item.quantity).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Remove */}
                                    <button
                                        onClick={() =>
                                            removeItem(item.product.id, item.size, item.color)
                                        }
                                        className="self-start p-1 text-charcoal/30 hover:text-destructive transition-colors"
                                        aria-label="Remove item"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="border-t border-linen px-6 py-5 space-y-4">
                        {/* Eco message */}
                        <div className="flex items-center gap-2 px-3 py-2.5 bg-sage/10 rounded-md">
                            <Leaf size={16} className="text-sage shrink-0" />
                            <p className="text-xs text-sage-dark">
                                Free carbon-neutral shipping on orders over $150
                            </p>
                        </div>

                        {/* Subtotal */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-charcoal/60">Subtotal</span>
                            <span className="text-lg font-heading font-semibold text-charcoal">
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>

                        {/* CTA */}
                        <button className="w-full py-4 bg-charcoal text-cream font-medium rounded-md hover:bg-charcoal-light transition-all duration-300 hover:shadow-lg text-sm uppercase tracking-wider">
                            Proceed to Checkout
                        </button>

                        <button
                            onClick={closeCart}
                            className="w-full text-center text-sm text-charcoal/50 hover:text-charcoal transition-colors"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
