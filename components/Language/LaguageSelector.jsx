"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./language.module.scss";
import "flag-icons/css/flag-icons.min.css";

// Languages Options
const languages = [
    { code: "en", label: "English", flag: "gb" },
    { code: "de", label: "Deutsch", flag: "de" },
    { code: "fr", label: "Français", flag: "fr" },
    { code: "it", label: "Italiano", flag: "it" },
    { code: "ar", label: "العربية", flag: "sa" },
];

export default function LanguageSelector({ currentLocale }) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const getPathWithLocale = (locale) => {
        const segments = pathname.split("/");
        console.log(currentLocale)
        segments[1] = locale;
        return segments.join("/") || "/";
    };

    const current = languages.find((l) => l.code === pathname.split("/")[1]) || languages[0];

    return (
        <div className={styles.dropdown}>
            {/* Translation BTN */}
            <button onClick={() => setOpen(!open)} className={styles.trigger}>
                <span className={`fi fi-${current.flag} mr-2`} />
                {current.label}
                <span className={styles.arrow}>▾</span>
            </button>

            {/* Translation Dropdown */}
            {open && (
                <ul className={styles.menu}>
                    {languages.map((lang) => (
                        <li key={lang.code}>
                            <Link
                                href={getPathWithLocale(lang.code)}
                                onClick={() => setOpen(false)}
                            >
                                <span className={`fi fi-${lang.flag} mr-2`} />
                                {lang.label}
                                {lang.code === current.code && (
                                    <span className={styles.check}>✔</span>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
