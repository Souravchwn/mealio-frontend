import styles from "./PeekingCat.module.css";

/**
 * The mess pets, peeking over the form. They watch while you type and cover their eyes
 * for a hidden password (see PeekingCat.module.css: the form's focus drives it, no script).
 */
export function PeekingPets() {
    return (
        <svg className={styles.cat} viewBox="0 0 320 88" aria-hidden>
            {/* cat */}
            <path className={styles.fur} d="M40 88c0-22 6-34 10-40L46 14l24 17c6-2 14-2 20 0l24-17-4 34c4 6 10 18 10 40z" />
            <Eyes />
            <path className={styles.line} d="M76 68l4 3 4-3M80 71v4M56 70l-20-3M56 76l-19 4M104 70l20-3M104 76l19 4" />
            <Paws className={styles.fur} />

            {/* dog */}
            <g transform="translate(140 0)">
                <path className={styles.dogFur} d="M42 88c0-30 0-64 38-64s38 34 38 64z" />
                <path className={styles.dogEar} d="M50 34c-22-4-30 30-18 46 14 4 16-18 22-34zM110 34c22-4 30 30 18 46-14 4-16-18-22-34z" />
                <Eyes />
                <ellipse cx="80" cy="69" rx="6" ry="4.5" className={styles.nose} />
                <path className={styles.line} d="M80 73v5M71 77c4 4 14 4 18 0" />
                <Paws className={styles.dogFur} />
            </g>

            {/* parrot, who never looks away */}
            <g className={styles.bird}>
                <path className={styles.birdBody} d="M278 88c-10-26-2-46 14-46s24 20 12 46z" />
                <path className={styles.beak} d="M302 52c12 0 13 11 3 16l-4-7z" />
                <circle cx="293" cy="55" r="3.5" className={styles.nose} />
            </g>
        </svg>
    );
}

function Eyes() {
    return (
        <g className={styles.eyes}>
            <circle cx="66" cy="55" r="8" className={styles.white} />
            <circle cx="94" cy="55" r="8" className={styles.white} />
            <g className={styles.pupils}>
                <circle cx="66" cy="56" r="4" />
                <circle cx="94" cy="56" r="4" />
            </g>
        </g>
    );
}

function Paws({ className }: { className: string }) {
    return (
        <>
            <g className={styles.pawLeft}>
                <path className={className} d="M42 92c0-30 40-30 40 0z" />
                <path className={styles.line} d="M55 72v8M68 72v8" />
            </g>
            <g className={styles.pawRight}>
                <path className={className} d="M78 92c0-30 40-30 40 0z" />
                <path className={styles.line} d="M91 72v8M104 72v8" />
            </g>
        </>
    );
}
