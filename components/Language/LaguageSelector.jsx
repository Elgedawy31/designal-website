"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import styles from "./language.module.scss";
import "flag-icons/css/flag-icons.min.css";

// Languages Options
const languages = [
  { code: "en", label: "English", flag: "gb" },
  { code: "ar", label: "العربية", flag: "sa" },
];

export default function LanguageSelector({ currentLocale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // إغلاق لما أضغط برا
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getPathWithLocale = (locale) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/") || "/";
  };

  const current =
    languages.find((l) => l.code === pathname.split("/")[1]) || languages[0];

  return (
    <div className={styles.dropdown} ref={ref}>
      {/* Translation BTN */}
      <button onClick={() => setOpen(!open)} className={styles.trigger}>
        <span className={`fi fi-${current.flag} mr-2`} />
        {current.label}
        <span className={styles.arrow}>▾</span>
      </button>

      {/* Translation Dropdown */}
      <ul className={`${styles.menu} ${open ? styles.open : ""}`}>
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
    </div>
  );
}
