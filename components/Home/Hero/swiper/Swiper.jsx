"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";
import bannar1 from "@/public/images/bannar.webp";
import bannar2 from "@/public/images/bannar2.webp";
import Image from "next/image";
import styles from "../hero.module.scss"

function HeroSwiper() {

    const slides = [
        {
            img: bannar1,
        },
        {
            img: bannar2,
        },
        {
            img: bannar1,
        },
    ];

    return (
        <Swiper
            modules={[Autoplay, EffectFade]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            speed={800}
            effect="fade"
            loop
            className={styles.heroSwiper}
        >
            {slides.map((s, i) => (
                <SwiperSlide key={i} className={styles.heroSlide}>
                    <div className={styles.slideContent}>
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
    )
}

export default HeroSwiper