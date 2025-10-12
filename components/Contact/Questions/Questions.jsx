"use client";
import { useState } from "react";
import styles from "./questions.module.scss";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
// import faqImage from "@/public/images/building_drop.webp"
import faqImage from "@/public/images/FAQpic.jpg";
// import Container from "@/components/layouts/Container/Container"

function Questions() {
  const t = useTranslations("FAQ");
  const [activeIndex, setActiveIndex] = useState(0);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    // { q: t("q3"), a: t("a3") },
    // { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
    { q: t("q6"), a: t("a6") },
  ];

  return (
    <section className={styles.section} id="faq">
      {/* <Container> */}
      <div className={styles.container}>
        <div
          className={styles.contentSide}
          data-aos="fade-right"
          data-aos-duration="1000"
        >
          <h2>{t("title")}</h2>
          <div className={styles.faqList}>
            {faqs.map((item, i) => (
              <div
                key={i}
                className={`${styles.faqItem} ${
                  activeIndex === i ? styles.active : ""
                }`}
              >
                <div className={styles.question} onClick={() => toggle(i)}>
                  {item.q}
                  <ChevronDown
                    style={{
                      transform:
                        activeIndex === i ? "rotate(180deg)" : "rotate(0)",
                    }}
                  />
                </div>
                <div className={styles.answer}>{item.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={styles.imageSide}
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <Image src={faqImage} alt="FAQ illustration" fill />
          <div className={styles.badge}>{/* <span>{t("badge")}</span> */}</div>
        </div>
      </div>
      {/* </Container> */}
    </section>
  );
}

export default Questions;
