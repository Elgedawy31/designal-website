"use client"
import { useState } from "react"
import styles from "./questions.module.scss"
import { ChevronDown } from "lucide-react"
import { useTranslations } from "next-intl"

function Questions() {
  const t = useTranslations("FAQ")
  const [activeIndex, setActiveIndex] = useState(null)

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
  ]

  return (
    <section className={styles.section} id="faq">
      <h2>{t("title")}</h2>

      {faqs.map((item, i) => (
        <div
          key={i}
          className={`${styles.faqItem} ${activeIndex === i ? styles.active : ""}`}
        >
          <div className={styles.question} onClick={() => toggle(i)}>
            {item.q}
            <ChevronDown
              style={{
                transform: activeIndex === i ? "rotate(180deg)" : "rotate(0)",
                transition: "transform 0.3s ease",
              }}
            />
          </div>
          <div className={styles.answer}>{item.a}</div>
        </div>
      ))}
    </section>
  )
}

export default Questions
