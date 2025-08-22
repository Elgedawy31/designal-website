"use client";
import { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, Clock, Plus, X } from "lucide-react";
import styles from "./floating.module.scss";
import { useTranslations } from "next-intl";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const t = useTranslations("Footer.contact")
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const items = [
    {
      label: "Whatsapp",
      icon: <MessageCircle size={20} />,
      link: "https://wa.me/201501060885",
      action: () => window.open("https://wa.me/201501060885", "_blank"),
    },
    {
      label: t("contact_us"),
      icon: <Phone size={20} />,
      link: "/contact/#form",
      action: () => (window.location.href = "/contact/#form"),
    },
    {
      label: t("working__hours"),
      icon: <Clock size={20} />,
      link: "#hours",
      action: () => setShowHours(true),
    },
  ];

  return (
    <div className={styles.fabWrapper} ref={ref}>
      <div className={`${styles.menu} ${open ? styles.open : ""}`} dir="ltr">
        {items.map((item, i) => (
          <button
            key={i}
            onClick={item.action}
            className={styles.item}
          >
            <span className={styles.label}>{item.label}</span>
            <span className={styles.icon}>{item.icon}</span>
          </button>
        ))}
      </div>

      <button className={styles.fab} onClick={() => setOpen(!open)}>
        {open ? <X size={24} /> : <Plus size={24} />}
      </button>

      {/* Modal Working Hours */}
      {showHours && (
        <div className={styles.modalOverlay} onClick={() => setShowHours(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>{t("working__hours")}</h3>
            <ul>
              <li>{t("hours")}</li>
            </ul>
            <button className={styles.closeBtn} onClick={() => setShowHours(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
