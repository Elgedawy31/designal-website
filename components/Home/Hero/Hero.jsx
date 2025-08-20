import styles from "./hero.module.scss";
import Container from "@/components/layouts/Container/Container";
import { Play } from "lucide-react";
import HeroSwiper from "./swiper/Swiper";
import FadeIn from "@/components/Animation/FadeIn";
import SlideInLeft from "@/components/Animation/SlideIn";
import { useTranslations } from "next-intl";

export default function Hero() {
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
            <SlideInLeft delay={0}>
              <h1 id="hero-heading">
                Your Trusted <span className={styles.outline}>Construction</span> Partner
              </h1>
              <p>
                {t("description")}
              </p>
            </SlideInLeft>

            <SlideInLeft delay={.5}>
              <div className={styles.ctaButtons}>
                <button
                  className={styles.primaryBtn}
                  aria-label="Work with us"
                >
                  {t("workBtn")}
                </button>

                {/* <button
                  className={styles.playBtn}
                  aria-label="Play company introduction video"
                >
                  <Play aria-hidden="true" />
                </button> */}
              </div>
            </SlideInLeft>
          </div>
        </Container>
      </div>

      <HeroSwiper aria-label="Hero image carousel" />
    </section>
  )
}
