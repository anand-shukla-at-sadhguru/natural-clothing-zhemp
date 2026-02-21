"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import type { Product } from "./data";

/* ═══════════════════════════════════════════════
   Cart Types
   ═══════════════════════════════════════════════ */

export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
    color: string;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

type CartAction =
    | { type: "ADD_ITEM"; payload: CartItem }
    | { type: "REMOVE_ITEM"; payload: { productId: string; size: string; color: string } }
    | { type: "UPDATE_QUANTITY"; payload: { productId: string; size: string; color: string; quantity: number } }
    | { type: "CLEAR_CART" }
    | { type: "TOGGLE_CART" }
    | { type: "OPEN_CART" }
    | { type: "CLOSE_CART" };

/* ═══════════════════════════════════════════════
   Context
   ═══════════════════════════════════════════════ */

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    itemCount: number;
    subtotal: number;
    addItem: (product: Product, size: string, color: string, quantity?: number) => void;
    removeItem: (productId: string, size: string, color: string) => void;
    updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/* ═══════════════════════════════════════════════
   Reducer
   ═══════════════════════════════════════════════ */

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "ADD_ITEM": {
            const existingIndex = state.items.findIndex(
                (item) =>
                    item.product.id === action.payload.product.id &&
                    item.size === action.payload.size &&
                    item.color === action.payload.color
            );

            if (existingIndex > -1) {
                const updatedItems = [...state.items];
                updatedItems[existingIndex] = {
                    ...updatedItems[existingIndex],
                    quantity: updatedItems[existingIndex].quantity + action.payload.quantity,
                };
                return { ...state, items: updatedItems, isOpen: true };
            }

            return { ...state, items: [...state.items, action.payload], isOpen: true };
        }

        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter(
                    (item) =>
                        !(
                            item.product.id === action.payload.productId &&
                            item.size === action.payload.size &&
                            item.color === action.payload.color
                        )
                ),
            };

        case "UPDATE_QUANTITY": {
            if (action.payload.quantity <= 0) {
                return {
                    ...state,
                    items: state.items.filter(
                        (item) =>
                            !(
                                item.product.id === action.payload.productId &&
                                item.size === action.payload.size &&
                                item.color === action.payload.color
                            )
                    ),
                };
            }
            return {
                ...state,
                items: state.items.map((item) =>
                    item.product.id === action.payload.productId &&
                        item.size === action.payload.size &&
                        item.color === action.payload.color
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ),
            };
        }

        case "CLEAR_CART":
            return { ...state, items: [] };

        case "TOGGLE_CART":
            return { ...state, isOpen: !state.isOpen };

        case "OPEN_CART":
            return { ...state, isOpen: true };

        case "CLOSE_CART":
            return { ...state, isOpen: false };

        default:
            return state;
    }
}

/* ═══════════════════════════════════════════════
   Provider
   ═══════════════════════════════════════════════ */

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, {
        items: [],
        isOpen: false,
    });

    const addItem = useCallback(
        (product: Product, size: string, color: string, quantity = 1) => {
            dispatch({ type: "ADD_ITEM", payload: { product, quantity, size, color } });
        },
        []
    );

    const removeItem = useCallback(
        (productId: string, size: string, color: string) => {
            dispatch({ type: "REMOVE_ITEM", payload: { productId, size, color } });
        },
        []
    );

    const updateQuantity = useCallback(
        (productId: string, size: string, color: string, quantity: number) => {
            dispatch({ type: "UPDATE_QUANTITY", payload: { productId, size, color, quantity } });
        },
        []
    );

    const clearCart = useCallback(() => dispatch({ type: "CLEAR_CART" }), []);
    const toggleCart = useCallback(() => dispatch({ type: "TOGGLE_CART" }), []);
    const openCart = useCallback(() => dispatch({ type: "OPEN_CART" }), []);
    const closeCart = useCallback(() => dispatch({ type: "CLOSE_CART" }), []);

    const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items: state.items,
                isOpen: state.isOpen,
                itemCount,
                subtotal,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                toggleCart,
                openCart,
                closeCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
