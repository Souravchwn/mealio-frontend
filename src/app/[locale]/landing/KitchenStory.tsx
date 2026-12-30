import type { CSSProperties, ReactNode } from "react";
import { InView } from "./InView";
import { Poke } from "./Poke";
import styles from "./KitchenStory.module.css";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** A line that is drawn in, in the order given. */
function Ink({ i, d, className }: { i: number; d: string; className?: string }) {
    return <path className={`${styles.ink} ${className ?? ""}`} style={at(i)} pathLength={1} d={d} />;
}

function Panel({ lines, children }: { lines: string[]; children: ReactNode }) {
    return (
        <InView className={styles.panel}>
            <Poke lines={lines}>
            <svg viewBox="0 0 320 240" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {children}
                <Ink i={0} d="M14 221c52-3 98 2 150 0s98-3 142 0" />
            </svg>
            </Poke>
        </InView>
    );
}

/** Someone walks home from the bazaar with a full bag in each hand. */
function Bazaar({ lines }: { lines: string[] }) {
    return (
        <Panel lines={lines}>
            <g className={styles.paint}>
                <path fill="#e0674f" d="M20 70l12-30h92l12 30c-5 12-19 12-24 0-5 12-18 12-23 0-5 12-18 12-23 0-5 12-18 12-23 0-4 11-16 12-23 0z" />
                <path fill="#8a5a3b" d="M28 168h100v52H28z" />
                <path fill="#f2b441" d="M44 168c0-16 22-16 22 0zM66 168c0-16 22-16 22 0zM55 154c0-14 22-14 22 0z" />
            </g>
            {/* the stall's parrot */}
            <g className={styles.parrot}>
                <g className={styles.paint}>
                    <path fill="#7fae1f" d="M66 40c-6-16 0-28 12-28s14 14 8 28z" />
                    <path fill="#3f9e8f" d="M68 38l-14 14 4-20z" />
                    <path fill="#e0674f" d="M89 18c8 0 9 7 3 11l-3-4z" />
                </g>
                <Ink i={4} d="M66 40c-6-16 0-28 12-28s14 14 8 28zM68 38l-14 14 4-20M89 18c8 0 9 7 3 11M82 20h1" />
            </g>
            {/* stall awning */}
            <Ink i={1} d="M20 70l12-30h92l12 30M20 70c5 12 19 12 24 0 5 12 18 12 23 0 5 12 18 12 23 0 5 12 18 12 23 0 4 11 16 12 23 0M28 80v140M128 80v140" />
            <Ink i={2} d="M28 168h100M44 168c0-16 22-16 22 0M66 168c0-16 22-16 22 0M55 154c0-14 22-14 22 0" />
            <g className={styles.walk}>
                <g className={styles.paint}>
                    <circle fill="#d99a6c" cx="218" cy="72" r="18" />
                    <path fill="#3f9e8f" d="M214 92c-14 8-18 34-16 66h40c2-30-2-58-16-66z" />
                    <path fill="#c4f04d" d="M167 163h32l-5 32h-22z" />
                    <path fill="#6c8fd6" d="M239 161h32l-5 32h-22z" />
                    <path fill="#f2b441" d="M248 160c8-24 24-24 30-16l8-6v18l-9-4-6 8z" />
                </g>
                <circle className={styles.ink} style={at(3)} pathLength={1} cx="218" cy="72" r="18" />
                <Ink i={4} d="M202 66c6-18 30-16 34 0M224 72h1M222 80c3 2 6 2 8 0" />
                <Ink i={4} d="M214 92c-14 8-18 34-16 66h40c2-30-2-58-16-66" />
                <Ink i={5} className={styles.accent} d="M213 93c6 14 8 38 4 65" />
                <Ink i={5} d="M204 102c-14 14-20 30-22 46M232 102c14 14 20 28 22 46" />
                <g className={styles.legA}>
                    <Ink i={6} d="M210 158l-12 60h-10" />
                </g>
                <g className={styles.legB}>
                    <Ink i={6} d="M228 158l14 60h12" />
                </g>
                <Ink i={7} className={styles.green} d="M172 162c-6-16 0-22 6-14 0-18 12-18 12 0" />
                <Ink i={7} d="M166 162h34l-5 34h-24zM172 162c2-16 18-16 20 0" />
                <Ink i={8} d="M238 160h34l-5 34h-24zM244 160c2-16 18-16 20 0M248 160c8-24 24-24 30-16l8-6v18l-9-4" />
            </g>
            {/* the cat that wants the fish */}
            <g className={styles.cat}>
                <g className={styles.paint}>
                    <path fill="#e8893a" d="M286 220c-6-18 0-30 10-32l-4-16 8 7h8l8-7-3 17c6 8 6 22 2 31z" />
                </g>
                <Ink i={9} d="M286 220c-6-18 0-30 10-32l-4-16 8 7h8l8-7-3 17c6 8 6 22 2 31zM298 188h1M308 188h1M301 195l3 2 3-2" />
                <g className={styles.tail}>
                    <Ink i={10} d="M314 216c12-2 4-22 2-34" />
                </g>
                <g className={styles.paw}>
                    <Ink i={10} d="M290 202c-8-2-12-10-12-18" />
                </g>
            </g>
        </Panel>
    );
}

/** The cook stirs the pot while it steams. */
function Cooking({ lines }: { lines: string[] }) {
    return (
        <Panel lines={lines}>
            <g className={styles.paint}>
                <path fill="#8a5a3b" d="M108 172h146v48H108z" />
                <path fill="#6c8fd6" d="M176 118c0 40 8 54 37 54s37-14 37-54z" />
                <circle fill="#d99a6c" cx="80" cy="74" r="19" />
                <path fill="#3f9e8f" d="M74 94c-18 10-22 40-20 78h44c2-30 0-64-12-78z" />
                <path fill="#e0674f" d="M66 112c10 6 22 6 30 0l2 60H62z" />
                <path fill="#f4efe4" d="M62 66c-12-22 10-30 18-20 8-10 30-4 20 20-12-8-26-8-38 0z" />
            </g>
            {/* the kitchen mouse */}
            <g className={styles.mouse}>
                <g className={styles.paint}>
                    <path fill="#b8b0a4" d="M270 219c0-18 26-20 36 0z" />
                    <path fill="#f2b441" d="M258 219v-12l12 12z" />
                </g>
                <Ink i={8} d="M270 219c0-18 26-20 36 0zM277 213h1M283 204c-4-9 10-11 8-1M306 218c10 2 6-12 12-12M258 219v-12l12 12" />
            </g>
            <g className={styles.toss}>
                <circle fill="#e0674f" cx="196" cy="112" r="7" />
                <path fill="#c4f04d" d="M214 108l8-14 6 14z" />
                <circle fill="#f2b441" cx="236" cy="112" r="6" />
            </g>
            <Ink i={1} d="M96 172h170M108 172v48M254 172v48M122 188h40v32M122 188v32" />
            <Ink i={2} d="M170 118h86M176 118c0 40 8 54 37 54s37-14 37-54M168 118c-12 0-12 14 2 14M258 118c12 0 12 14-2 14" />
            <g className={styles.flame}>
                <path fill="#f2b441" stroke="none" d="M196 172c-6-8 2-10 4-16 8 8 6 14 2 16zM222 172c-6-8 2-10 4-16 8 8 6 14 2 16z" />
                <Ink i={3} className={styles.accent} d="M196 172c-6-8 2-10 4-16 8 8 6 14 2 16M222 172c-6-8 2-10 4-16 8 8 6 14 2 16" />
            </g>
            <circle className={styles.ink} style={at(3)} pathLength={1} cx="80" cy="74" r="19" />
            <Ink i={4} d="M62 66c4-20 36-20 38 0M94 56c14-2 18 10 8 16M86 74h1M82 84c4 3 8 2 10-1" />
            <Ink i={5} d="M74 94c-18 10-22 40-20 78h44c2-30 0-64-12-78M58 172l-4 48H42M92 172l6 48h12" />
            <Ink i={6} className={styles.accent} d="M66 112c10 6 22 6 30 0l2 60H62z" />
            <g className={styles.stir}>
                <Ink i={7} d="M88 108c18 26 44 24 70 0M158 108l44 32M198 138c4 10 16 12 18 4" />
            </g>
            <g className={styles.steam}>
                <path d="M190 104c-12-14 12-20 0-36" />
                <path d="M214 100c-12-16 12-24 0-44" />
                <path d="M238 104c-12-14 12-20 0-36" />
            </g>
        </Panel>
    );
}

/** Mess mates eat together under one lamp. */
function Dinner({ lines }: { lines: string[] }) {
    return (
        <Panel lines={lines}>
            <g className={styles.paint}>
                <path fill="#8a5a3b" d="M34 166h252v14H34z" />
            </g>
            <g className={styles.lamp}>
                <path className={styles.glow} d="M138 56L96 166h128L182 56z" />
                <path fill="#f2b441" stroke="none" d="M138 56c2-28 42-28 44 0z" />
                <Ink i={1} d="M160 0v34M138 56c2-28 42-28 44 0z" />
                <circle cx="160" cy="62" r="6" className={styles.bulb} />
            </g>
            {[60, 160, 260].map((x, n) => (
                <g key={x} className={styles.diner} style={at(n)}>
                    <g className={styles.paint}>
                        <circle fill="#d99a6c" cx={x} cy="108" r="17" />
                        <path fill={["#6c8fd6", "#e0674f", "#3f9e8f"][n]} d={`M${x - 26} 166c0-50 52-50 52 0z`} />
                    </g>
                    <circle className={styles.ink} style={at(2 + n)} pathLength={1} cx={x} cy="108" r="17" />
                    <Ink i={3 + n} d={`M${x - 17} 102c6-18 30-16 34 2M${x - 7} 108h1M${x + 7} 108h1M${x - 6} 115c4 4 9 4 12 0`} />
                    <Ink i={4 + n} d={`M${x - 26} 166c0-50 52-50 52 0`} />
                </g>
            ))}
            <Ink i={7} d="M18 166h284M34 166v54M286 166v54" />
            {[60, 160, 260].map((x, n) => (
                <g key={x} className={styles.bite} style={at(n)}>
                    <g className={styles.paint}>
                        <path fill="#f4efe4" d={`M${x - 24} 158h48c-4 8-44 8-48 0z`} />
                        <path fill="#f2b441" d={`M${x - 14} 158c6-12 22-12 28 0z`} />
                    </g>
                    <Ink i={8 + n} d={`M${x - 24} 158h48c-4 8-44 8-48 0z`} />
                    <Ink i={9 + n} className={styles.green} d={`M${x - 14} 157c6-12 22-12 28 0`} />
                </g>
            ))}
            {/* the dog waiting under the table */}
            <g className={styles.dog}>
                <g className={styles.paint}>
                    <path fill="#c98d4f" d="M92 220c-4-20 8-28 24-26l4-10c2-8 24-8 26 0l2 14c0 8-6 12-14 12l-2 10z" />
                    <path fill="#7a4a28" d="M121 182c-10 0-12 16-6 20l8-12zM145 182c10 0 10 16 4 20l-6-12z" />
                </g>
                <Ink i={11} d="M92 220c-4-20 8-28 24-26l4-10c2-8 24-8 26 0l2 14c0 8-6 12-14 12l-2 10M121 182c-10 0-12 16-6 20l8-12M145 182c10 0 10 16 4 20l-6-12M128 190h1M140 190h1M131 198h7M134 202c0 8 8 8 6 0" />
                <g className={styles.dogTail}>
                    <Ink i={12} d="M93 208c-10-2-12-12-8-20" />
                </g>
            </g>
            <g className={styles.hearts} fill="#e0674f" stroke="none">
                {[104, 210].map((x) => (
                    <path key={x} d={`M${x} 92c-14-9-8-20 0-12 8-8 14 3 0 12z`} />
                ))}
            </g>
        </Panel>
    );
}

/** A day in the mess, told in three hand-drawn panels. */
export { Dinner as DinnerScene };

export function KitchenStory({ hint, lines }: { hint: string; lines: Record<"bazaar" | "cook" | "dinner", string[]> }) {
    return (
        <div className={styles.story}>
            <p className={styles.hint}>{hint}</p>
            <Bazaar lines={lines.bazaar} />
            <Cooking lines={lines.cook} />
            <Dinner lines={lines.dinner} />
        </div>
    );
}
