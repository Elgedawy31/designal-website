import styles from "./hero.module.scss";
import Container from "@/components/layouts/Container/Container";
import { Play } from "lucide-react";
import HeroSwiper from "./swiper/Swiper";
import FadeIn from "@/components/Animation/FadeIn";
import SlideInLeft from "@/components/Animation/SlideIn";
import { useTranslations } from "next-intl";
import Link from "next/link";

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
              <h1 id="hero-heading" data-aos="fade-left" data-aos-duration="1000">
                DESIGNAL ENGINEERING 
                {/* // <span className={styles.outline}>Construction</span> 
                Partner */}
              </h1>
              <p data-aos="fade-left" data-aos-duration="1000">
                {t("description")}
              </p>

              <div className={styles.ctaButtons} data-aos="fade-left" data-aos-duration="1500">
                <Link href={"/contact/#form"}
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
  )
}
