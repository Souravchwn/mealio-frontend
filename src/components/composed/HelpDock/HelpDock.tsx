"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { X } from "lucide-react";
import { ThemeToggle } from "@/components/composed/ThemeToggle/ThemeToggle";
import styles from "./HelpDock.module.css";

const QUESTIONS = ["what", "free", "start", "join", "meals", "rate", "guests", "password", "telegram"] as const;
type Question = (typeof QUESTIONS)[number];

function BotFace() {
    return (
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M16 9V4M6 9h20a3 3 0 013 3v10a3 3 0 01-3 3H14l-7 4v-4H6a3 3 0 01-3-3V12a3 3 0 013-3z" />
            <circle cx="16" cy="4" r="1.5" />
            <path d="M11 15v2M21 15v2M13 21c2 1.5 4 1.5 6 0" />
        </svg>
    );
}

/**
 * Floating help bot, plus the light/dark switch on phones.
 * The bot answers a fixed set of questions from the translations: no AI and no network calls.
 * `raised` keeps it clear of the landing page's bottom call-to-action bar.
 */
export function HelpDock({ raised = false }: { raised?: boolean }) {
    const t = useTranslations("help");
    const locale = useLocale();
    const [open, setOpen] = useState(false);
    const [asked, setAsked] = useState<Question[]>([]);
    const end = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    // keep the newest answer in view
    useEffect(() => {
        end.current?.scrollIntoView({ block: "nearest" });
    }, [asked, open]);

    const left = QUESTIONS.filter((q) => !asked.includes(q));

    return (
        <div className={styles.dock} data-raised={raised}>
            {open && (
                <div className={styles.panel} role="dialog" aria-label={t("title")}>
                    <div className={styles.head}>
                        <span>{t("title")}</span>
                        <button type="button" className={styles.close} onClick={() => setOpen(false)} aria-label={t("close")}>
                            <X size={18} />
                        </button>
                    </div>
                    <div className={styles.chat}>
                        <div className={styles.log} aria-live="polite">
                            <p className={styles.bot}>{t("hello")}</p>
                            {asked.map((q) => (
                                <div key={q} className={styles.pair}>
                                    <p className={styles.me}>{t(`faq.${q}.q`)}</p>
                                    <p className={styles.bot}>{t(`faq.${q}.a`)}</p>
                                </div>
                            ))}
                        </div>
                        <div ref={end} />
                        <div className={styles.chips}>
                            {left.map((q) => (
                                <button key={q} type="button" className={styles.chip} onClick={() => setAsked((a) => [...a, q])}>
                                    {t(`faq.${q}.q`)}
                                </button>
                            ))}
                        </div>
                        <Link href={`/${locale}/support`} className={styles.support}>
                            {t("support")}
                        </Link>
                    </div>
                </div>
            )}

            <div className={styles.buttons}>
                <span className={styles.theme}>
                    <ThemeToggle />
                </span>
                <button type="button" className={styles.botBtn} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={t("open")}>
                    {open ? <X size={24} /> : <BotFace />}
                </button>
            </div>
        </div>
    );
}
