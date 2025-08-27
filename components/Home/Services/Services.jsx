"use client";
import { useCallback, useState } from "react";
import styles from "./services.module.scss";
import SectionsHead from "@/components/Headers/sections/Sections";
import { useTranslations } from "next-intl";
import { BookAlert, Cable, DraftingCompass, Gamepad, Hammer, Handshake, PaintbrushVertical, Wrench } from "lucide-react";
import { usePathname } from "next/navigation";



export default function Services(props) {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);
  const t = useTranslations("Services");
  console.log("**",pathname)
  const servicesData = [
    {
      icon: <PaintbrushVertical />,
      title: t("service1"),
      description: t("description1"),
      header: t("service1__title"),
      // content: t("content1"),
      list: [
        t("s1_1"),
        t("s1_2"),
        t("s1_3"),
        t("s1_4"),
        t("s1_5"),
      ]
    },
    {
      icon: <Hammer />,
      title: t("service2"),
      description: t("description2"),
      header: t("service2__title"),
      // content: t("content2"),
      list: [
        t("s2_1"),
        t("s2_2"),
        t("s2_3"),
        t("s2_4"),
        t("s2_5"),
      ]
    },
    {
      icon: <Cable />,
      title: t("service4"),
      description: t("description4"),
      header: t("service4__title"),
      // content: t("content4"),
      list: [
        t("s4_1"),
        t("s4_2"),
        t("s4_3"),
        t("s4_4"),
        t("s4_5"),
      ]
    },
    {
      icon: <Wrench />,
      title: t("service5"),
      description: t("description5"),
      header: t("service5__title"),
      // content: t("content5"),
      list: [
        t("s5_1"),
        t("s5_2"),
        t("s5_3"),
        t("s5_4"),
        t("s5_5"),
      ]
    },
    {
      icon: <BookAlert />,
      title: t("service3"),
      description: t("description3"),
      header: t("service3__title"),
      // content: t("content3"),
      list: [
        t("s3_1"),
        t("s3_2"),
        t("s3_3"),
        t("s3_4"),
        t("s3_5"),
      ]
    },
    {
      icon: <DraftingCompass />,
      title: t("service6"),
      description: t("description6"),
      header: t("service6__title"),
      // content: t("content6"),
      list: [
        t("s6_1"),
        t("s6_2"),
        t("s6_3"),
        t("s6_4"),
        t("s6_5"),
        t("s6_6"),
      ]
    },
    {
      icon: <Handshake />,
      title: t("service7"),
      description: t("description7"),
      header: t("service7__title"),
      // content: t("content7"),
      list: [
        t("s7_1"),
        t("s7_2"),
        t("s7_3"),
        t("s7_4"),
      ]
    },
  ];

  const ContentBox = useCallback(() => {
    return (
      <div className={styles.contentBox}>
        <h2 data-aos="fade-left" data-aos-duration="1000"><span>{servicesData[activeIndex].title}</span> {servicesData[activeIndex].icon}</h2>
        <p data-aos="fade-left" data-aos-duration="1300">{servicesData[activeIndex].header}</p>
        <ul className={styles.detailList}>
          {servicesData[activeIndex].list.map((item, index) => (
            <li key={index} data-aos="fade-left" data-aos-duration={`${(index * 500) + 1000}`}>{item}</li>
          ))}
        </ul>
      </div>)
  }, [activeIndex])

  return (
    <section className={styles.servicesSection} id="services">

      <div className={styles.imageWrapper}>
        {/* <img
          src="https://placehold.co/1600x700"
          alt="Construction background"
        /> */}
      </div>

      {/* Left Menu Box */}
      <div className={`${styles.contentBox} ${styles.darkBox}`}>
        <h2 data-aos="fade-left" data-aos-duration="1000">{t("title")}</h2>
        <p data-aos="fade-left" data-aos-duration="1000">
          {/* this comment for Dynamic description you can uncomment it and it will work */}
          {/* {servicesData[activeIndex].description} */}
          {t("slogan")}
        </p>
        <ul className={styles.menuList} data-aos="fade-left" data-aos-duration="1000">
          {servicesData.map((service, index) => (
            <li
              key={index}
              className={activeIndex === index ? styles.active : ""}
              onClick={() => setActiveIndex(index)}
            >
              {service.icon}  <span>{service.title}</span>
            </li>
          ))}
        </ul>

      </div>

      {/* Right Content Box */}
      <ContentBox />

    </section>
  );
}
