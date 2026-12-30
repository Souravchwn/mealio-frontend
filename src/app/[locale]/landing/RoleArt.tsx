import type { CSSProperties } from "react";
import { InView } from "./InView";
import styles from "./StepArt.module.css";

const DRAWINGS = {
    // a phone with a meal switched on
    member: ["M20 6h24a4 4 0 014 4v44a4 4 0 01-4 4H20a4 4 0 01-4-4V10a4 4 0 014-4zM28 52h8", "M24 28h16a5 5 0 010 10H24a5 5 0 010-10z", "M38 33h2"],
    // a bazaar bag
    manager: ["M10 24h44l-5 32H15z", "M22 24c0-18 20-18 20 0", "M24 40l6 6 11-12"],
    // the khata
    admin: ["M14 8h36v48H14z", "M24 8v48", "M31 22h12M31 32h12M31 42h7"],
    // a steaming pot
    cook: ["M12 32h40c0 18-6 24-20 24S12 50 12 32zM6 32h52", "M24 24c-5-6 5-8 0-16", "M40 24c-5-6 5-8 0-16"],
} as const;

export function RoleArt({ role }: { role: keyof typeof DRAWINGS }) {
    return (
        <InView>
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {DRAWINGS[role].map((d, i) => (
                    <path key={d} className={`${styles.draw} ${i === 2 ? styles.pen : ""}`} style={{ "--i": i * 4 } as CSSProperties} pathLength={1} d={d} />
                ))}
            </svg>
        </InView>
    );
}
