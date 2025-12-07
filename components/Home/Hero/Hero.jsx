"use client";
import styles from "./hero.module.scss";
import Container from "@/components/layouts/Container/Container";
import { Play } from "lucide-react";
import dynamic from "next/dynamic";
import FadeIn from "@/components/Animation/FadeIn";
import SlideInLeft from "@/components/Animation/SlideIn";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useLocale } from "next-intl";

const HeroSwiper = dynamic(() => import("./swiper/Swiper"), { ssr: false });

export default function Hero() {
  const locale = useLocale();
  const t = useTranslations("Hero");

  return (
    <section
      className={styles.section}
      id="hero"
      aria-labelledby="hero-heading"
    >
      <div className={styles.section__content}>
        <Container screen>
          <div className={styles.textLayer}>
            <h1 id="hero-heading" data-aos="fade-left" data-aos-duration="1000">
              {t.rich("company", {
                bold: (chunks) => <span className={styles.bold}>{chunks}</span>,
              })}
              {/* // <span className={styles.outline}>Construction</span> 
                Partner */}
            </h1>
            <p data-aos="fade-left" data-aos-duration="1000">
              {t("description")}
            </p>

            <div
              className={styles.ctaButtons}
              data-aos="fade-left"
              data-aos-duration="1500"
            >
              <Link
                href={`${locale}/#about`}
                className={styles.primaryBtn}
                aria-label="Work with us"
              >
                {t("workBtn")}
              </Link>

              {/* <button
                  className={styles.playBtn}
                  aria-label="Play company introduction video"
                >
                  <Play aria-hidden="true" />
                </button> */}
            </div>
          </div>
        </Container>
      </div>

      <HeroSwiper aria-label="Hero image carousel" />
    </section>
  );
}
