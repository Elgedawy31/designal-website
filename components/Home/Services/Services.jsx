"use client";
import { useCallback, useState, useEffect } from "react";
import styles from "./services.module.scss";
import { useLocale, useTranslations } from "next-intl";
import {
  Box,
  Cable,
  PencilRuler,
  BrickWall,
  Handshake,
  Building,
  Wrench,
  CheckCircle,
  Workflow,
  AlertTriangle,
  ClipboardCheck,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

export default function Services() {
  const searchParams = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(0);
  const t = useTranslations("Services");
  const locale = useLocale();

  const servicesData = [
    {
      slug: "design",
      icon: <Building />,
      title: t("service1"),
      description: t("description1"),
      header: t("service1__title"),
      list: [t("s1_1"), t("s1_2"), t("s1_3"), t("s1_4"), t("s1_5")],
    },
    {
      slug: "construction",
      icon: <BrickWall />,
      title: t("service2"),
      description: t("description2"),
      header: t("service2__title"),
      list: [
        t("s2_1"),
        t("s2_2"),
        t("s2_3"),
        t("s2_4"),
        t("s2_5"),
        t("s2_6"),
        locale === "en" && t("s2_7"),
      ].filter(Boolean), 
    },
    {
      slug: "cabling",
      icon: <Cable />,
      title: t("service4"),
      description: t("description4"),
      header: t("service4__title"),
      list: [t("s4_1"), t("s4_2"), t("s4_3"), t("s4_4"), t("s4_5")],
    },
    {
      slug: "maintenance",
      icon: <Wrench />,
      title: t("service5"),
      description: t("description5"),
      header: t("service5__title"),
      list: [t("s5_1"), t("s5_2"), t("s5_3"), t("s5_4"), t("s5_5")],
    },
    {
      slug: "training",
      icon: <Box />,
      title: t("service3"),
      description: t("description3"),
      header: t("service3__title"),
      list: [t("s3_1"), t("s3_6"), t("s3_2"), t("s3_3"), t("s3_4"), t("s3_5")],
    },
    {
      slug: "planning",
      icon: <PencilRuler />,
      title: t("service6"),
      description: t("description6"),
      header: t("service6__title"),
      list: [t("s6_1"), t("s6_2"), t("s6_3"), t("s6_4"), t("s6_6")],
    },
    {
      slug: "consulting",
      icon: <Handshake />,
      title: t("service7"),
      description: t("description7"),
      header: t("service7__title"),
      list: [t("s7_1"), t("s7_2"), t("s7_3"), t("s7_4")],
    },
    {
      slug: "computational-design",
      icon: <Workflow />,
      title: t("service8"),
      header: t("service8__title"),
      list: [t("s8_1"), t("s8_2"), t("s8_3"), t("s8_4"), t("s8_5")],
    },
    {
      slug: "Risk-Assessment",
      icon: <AlertTriangle />,
      title: t("service9"),
      header: t("service9__title"),
      list: [t("s9_1"), t("s9_2"), t("s9_3"), t("s9_4"), t("s9_5")],
    },
    {
      slug: "Quality-Control",
      icon: <ClipboardCheck />,
      title: t("service10"),
      header: t("service10__title"),
      list: [t("s10_1"), t("s10_2"), t("s10_3"), t("s10_4"), t("s10_5")],
    },
  ];

  useEffect(() => {
    const activeSlug = searchParams.get("active");
    if (!activeSlug) return;
    const index = servicesData.findIndex(
      (service) => service.slug === activeSlug
    );
    if (index !== -1) {
      setActiveIndex(index);
      document
        .getElementById("services")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [searchParams]);

  const ContentBox = useCallback(() => {
    return (
      <div className={styles.contentBox}>
        <h2 data-aos="fade-left" data-aos-duration="1000">
          <span>{servicesData[activeIndex].title}</span>{" "}
          {servicesData[activeIndex].icon}
        </h2>
        <p data-aos="fade-left" data-aos-duration="1300">
          {servicesData[activeIndex].header}
        </p>
        <ul className={styles.detailList}>
          {servicesData[activeIndex].list.map((item, index) => (
            <li
              className="flex items-start gap-2"
              key={index}
              data-aos="fade-left"
              data-aos-duration={`${index * 500 + 1000}`}
            >
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                <CheckCircle size={18} className="text-primary" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }, [activeIndex]);

  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.imageWrapper}></div>
      <div className={`${styles.contentBox} ${styles.darkBox}`}>
        <h2 data-aos="fade-left" data-aos-duration="1000">
          {t("title")}
        </h2>
        <p data-aos="fade-left" data-aos-duration="1000">
          {t("slogan")}
        </p>
        <ul
          className={styles.menuList}
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          {servicesData.map((service, index) => (
            <li
              key={index}
              className={activeIndex === index ? styles.active : ""}
              onClick={() => setActiveIndex(index)}
            >
              {service.icon} <span>{service.title}</span>
            </li>
          ))}
        </ul>
      </div>
      <ContentBox />
    </section>
  );
}
