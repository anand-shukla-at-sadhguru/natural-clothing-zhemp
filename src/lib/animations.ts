"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * Custom hook for scroll-triggered reveal animations.
 * Uses IntersectionObserver to add 'revealed' class when element enters viewport.
 */
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/**
 * Hook to observe multiple children for staggered animations.
 * Call on a parent container; all children with scroll-reveal class will animate.
 */
export function useStaggerReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const children = container.querySelectorAll(
      ".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -30px 0px" }
    );

    children.forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/**
 * Hook for parallax scroll effect on an element
 */
export function useParallax(speed = 0.3) {
  const ref = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    const scrolled = window.scrollY;
    const offset = scrolled * speed;
    element.style.transform = `translateY(${offset}px)`;
  }, [speed]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return ref;
}

/**
 * Hook for navbar scroll-aware background
 */
export function useScrollAware(scrollThreshold = 50) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const element = ref.current;
      if (!element) return;
      if (window.scrollY > scrollThreshold) {
        element.classList.add("scrolled");
      } else {
        element.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollThreshold]);

  return ref;
}
