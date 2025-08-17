"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

import Image from "next/image";
import styles from "./hero.module.scss";

import { useState, useRef } from "react";

import bannar1 from "@/public/images/bannar.webp";
import bannar2 from "@/public/images/bannar.webp";
import Container from "@/components/layouts/Container/Container";
import { Play } from "lucide-react";

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);

  const slides = [
    {
      title: (
        <>
          Your Trusted <span className={styles.outline}>Construction</span> Partner
        </>
      ),
      desc: "We Developed Landmark Real Estate Projects That Deliver Lasting Value To Investors And Communities.",
      img: bannar1,
      btn: "Work With Us",
    },
    {
      title: (
        <>
          Innovative <span className={styles.outline}>Designs</span>
        </>
      ),
      desc: "We deliver cutting-edge solutions tailored to your business needs.",
      img: bannar2,
      btn: "Discover More",
    },
    {
      title: (
        <>
          Building The <span className={styles.outline}>Future</span>
        </>
      ),
      desc: "Trusted solutions with modern engineering excellence.",
      img: bannar1,
      btn: "Get Started",
    },
  ];

  return (
    <section className={styles.section}>


      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        speed={1000000}
        effect="fade"
        loop
        className={styles.heroSwiper}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i} className={styles.heroSlide}>
            <div className={styles.slideContent}>
              <Container screen>
                <div className={styles.textLayer}>
                  <h1>{s.title}</h1>
                  <p>{s.desc}</p>

                  <div className={styles.ctaButtons}>
                    <button className={styles.primaryBtn}>{s.btn}</button>
                    <div className={styles.playBtn}><Play /></div>
                  </div>
                </div>
              </Container>

              <div className={styles.imageLayer}>
                <Image
                  src={s.img}
                  alt="Banner"
                  className={styles.buildingImg}
                  priority={i === 0}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <svg className={styles.section__wave} id="wave" style={{ transform: "rotate(0deg); transition: 0.3s" }} viewBox="0 0 1440 210" version="1.1" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sw-gradient-0" x1="0" x2="0" y1="1" y2="0"><stop stopColor="rgba(3, 27, 63, 0)" offset="0%"></stop><stop stopColor="rgba(104.619, 118.268, 138.742, 1)" offset="100%"></stop></linearGradient></defs><path style={{ transform: "translate(0, 0px); opacity:1" }} fill="url(#sw-gradient-0)" d="M0,147L1440,21L2880,147L4320,126L5760,42L7200,84L8640,189L10080,21L11520,84L12960,147L14400,168L15840,63L17280,21L18720,63L20160,21L21600,0L23040,42L24480,105L25920,21L27360,126L28800,42L30240,63L31680,189L33120,84L34560,21L34560,210L33120,210L31680,210L30240,210L28800,210L27360,210L25920,210L24480,210L23040,210L21600,210L20160,210L18720,210L17280,210L15840,210L14400,210L12960,210L11520,210L10080,210L8640,210L7200,210L5760,210L4320,210L2880,210L1440,210L0,210Z"></path><defs><linearGradient id="sw-gradient-1" x1="0" x2="0" y1="1" y2="0"><stop stopColor="rgba(255, 255, 255, 0)" offset="0%"></stop><stop stopColor="rgba(195.661, 195.661, 195.661, 1)" offset="100%"></stop></linearGradient></defs><path style={{ transform: "translate(0, 50px); opacity:0.9" }} fill="url(#sw-gradient-1)" d="M0,63L1440,42L2880,168L4320,189L5760,189L7200,84L8640,63L10080,84L11520,84L12960,147L14400,84L15840,84L17280,21L18720,63L20160,42L21600,21L23040,189L24480,147L25920,84L27360,105L28800,21L30240,84L31680,189L33120,84L34560,63L34560,210L33120,210L31680,210L30240,210L28800,210L27360,210L25920,210L24480,210L23040,210L21600,210L20160,210L18720,210L17280,210L15840,210L14400,210L12960,210L11520,210L10080,210L8640,210L7200,210L5760,210L4320,210L2880,210L1440,210L0,210Z"></path></svg>
    </section>
  )
}
