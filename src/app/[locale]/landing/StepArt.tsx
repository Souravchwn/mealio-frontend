import type { CSSProperties } from "react";
import styles from "./StepArt.module.css";

/** Order in which the parts of a drawing appear. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** Mess mates take their places around one table. */
function Table() {
    const plates = [
        [80, 18],
        [116, 50],
        [80, 82],
        [44, 50],
    ];
    return (
        <>
            <circle cx="80" cy="50" r="22" />
            <path className={styles.draw} style={at(0)} pathLength={1} d="M70 52c0 7 4 10 10 10s10-3 10-10zM76 45c-2-3 2-4 0-7M84 45c-2-3 2-4 0-7" />
            {plates.map(([x, y], i) => (
                <g key={i} className={styles.pop} style={at(i + 2)}>
                    <circle cx={x} cy={y} r="11" className={i === 3 ? styles.marked : styles.paper} />
                    <circle cx={x} cy={y} r="5" />
                </g>
            ))}
        </>
    );
}

/** A week of breakfast, lunch and dinner, ticked once. */
function Week() {
    const skipped = new Set(["0-5", "0-6", "2-5"]);
    return (
        <>
            {[0, 1, 2].map((row) =>
                [0, 1, 2, 3, 4, 5, 6].map((day) => {
                    const x = 14 + day * 20;
                    const y = 18 + row * 24;
                    return (
                        <g key={`${row}-${day}`}>
                            <rect x={x} y={y} width="14" height="16" rx="3" className={day > 4 ? styles.weekend : undefined} />
                            {!skipped.has(`${row}-${day}`) && (
                                <path className={`${styles.draw} ${styles.tick}`} style={at(day + row * 2)} pathLength={1} d={`M${x + 3} ${y + 8}l3 4 6-8`} />
                            )}
                        </g>
                    );
                }),
            )}
        </>
    );
}

/** Vegetables go into the bag and the rate comes out. */
function Bazaar({ rate }: { rate: string }) {
    return (
        <>
            <g className={styles.drop} style={at(0)}>
                <path className={styles.paper} d="M47 50c-6-9-7-18-4-24 7 3 12 13 11 24z" />
                <path d="M44 27l-2-9M46 27l5-8" />
            </g>
            <g className={styles.drop} style={at(2)}>
                <circle cx="66" cy="42" r="11" className={styles.marked} />
                <path d="M66 31v-6" />
            </g>
            <g className={styles.drop} style={at(4)}>
                <path className={styles.paper} d="M76 46c8-14 20-18 28-12l9-6v18l-9-4c-8 8-20 10-28 4z" />
                <circle cx="84" cy="43" r="1" />
            </g>
            <path className={styles.paper} d="M34 48h68l-7 42H41z" />
            <path d="M52 48c0-14 32-14 32 0" />
            <g className={styles.pop} style={at(9)}>
                <path className={styles.paper} d="M108 62h36a4 4 0 014 4v16a4 4 0 01-4 4h-36l-9-12z" />
                <text x="126" y="79" textAnchor="middle" className={styles.price}>
                    {rate}
                </text>
            </g>
        </>
    );
}

export function StepArt({ step, rate }: { step: "one" | "two" | "three"; rate: string }) {
    return (
        <svg className={styles.art} viewBox="0 0 160 100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            {step === "one" && <Table />}
            {step === "two" && <Week />}
            {step === "three" && <Bazaar rate={rate} />}
        </svg>
    );
}
