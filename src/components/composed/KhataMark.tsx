/** The brand mark: a khata (ledger notebook) with its margin line and two ruled lines. */
export function KhataMark({ size = 22 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden style={{ flex: "none" }}>
            <rect x="3.5" y="2.5" width="17" height="19" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M8.5 2.5v19" stroke="var(--lp-margin)" strokeWidth="1.8" />
            <path d="M11.5 9h5.5M11.5 13h5.5M11.5 17h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}
