"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./KitchenStory.module.css";

/** A scene that reacts when tapped: the drawing moves and says its next line. */
export function Poke({ lines, children }: { lines: string[]; children: ReactNode }) {
    const [line, setLine] = useState(0);
    const [poked, setPoked] = useState(false);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    function poke() {
        setLine((n) => (n + 1) % lines.length);
        setPoked(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setPoked(false), 1200);
    }

    return (
        <button type="button" className={styles.poke} data-poke={poked} onClick={poke}>
            {/* keyed so the bubble pops again for every new line */}
            <span key={line} className={styles.bubble} aria-live="polite">
                {lines[line]}
            </span>
            {children}
        </button>
    );
}
