"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ThemeToggle } from "@/components/composed/ThemeToggle/ThemeToggle";
import { LocaleSwitcher } from "@/components/composed/LocaleSwitcher/LocaleSwitcher";
import { KhataMark } from "@/components/composed/KhataMark";
import { DinnerScene } from "../landing/KitchenStory";
import { PeekingPets } from "./PeekingCat";
import { HelpDock } from "@/components/composed/HelpDock/HelpDock";
import styles from "./auth.module.css";

/** Split auth layout: ink brand panel with the mess at dinner + form side. */
export function AuthShell({ title, subtitle, children, footer }: {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer: ReactNode;
}) {
    const locale = useLocale();
    const tc = useTranslations("common");
    const ta = useTranslations("auth.shell");
    const ts = useTranslations("landing.story");
    const { isAuthenticated } = useAuth();

    return (
        <div className={styles.page}>
            {/* Brand panel — a band on phones, a full side panel on desktop */}
            <aside className={styles.visual}>
                <div className={styles.visualTop}>
                    <Link href={`/${locale}${isAuthenticated ? "/overview" : ""}`} className={styles.backLink} aria-label={tc("back")}>
                        <ArrowLeft size={18} />
                    </Link>
                    <div className={styles.prefs}>
                        <LocaleSwitcher />
                        <ThemeToggle />
                    </div>
                </div>

                <div className={styles.brandBlock}>
                    <h2 className={styles.brandName}>
                        <KhataMark size={40} />
                        {tc("appName")}
                    </h2>
                    <p className={styles.brandTagline}>{ta("tagline")}</p>
                </div>

                <div className={styles.scene}>
                    <DinnerScene lines={[ts("dinner1"), ts("dinner2"), ts("dinner3")]} />
                </div>
            </aside>

            {/* Form */}
            <main className={styles.formSide}>
                <div className={styles.formContainer}>
                    <PeekingPets />
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>{subtitle}</p>
                    {children}
                    <p className={styles.switchAuth}>{footer}</p>
                </div>
            </main>
            <HelpDock />
        </div>
    );
}

/** Password input with a show / hide toggle. */
export function PasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
    const ta = useTranslations("auth.shell");
    const [visible, setVisible] = useState(false);
    return (
        <span className={styles.passwordWrap}>
            <input {...props} type={visible ? "text" : "password"} className={styles.input} />
            <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? ta("hidePassword") : ta("showPassword")}
            >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
        </span>
    );
}
