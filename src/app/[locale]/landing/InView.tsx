"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Starts a drawing's CSS animation the first time it is scrolled into view, once.
 * Without JavaScript, or with reduced motion, no `data-play` is set and the drawing shows finished.
 */
export function InView({ className, children }: { className?: string; children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        el.dataset.play = "false";
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                el.dataset.play = "true";
                io.disconnect();
            },
            { threshold: 0.2 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}
