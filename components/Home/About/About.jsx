"use client";
import { useState, useRef, useCallback } from "react";
import Container from "@/components/layouts/Container/Container";
import Tabs from "@/components/Tabs/Tabs";
import SectionsHead from "@/components/Headers/sections/Sections";
import styles from "./about.module.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import { useTranslations } from "next-intl";
import mission from "@/public/images/mission.webp";
import vission from "@/public/images/vission.webp";
import team from "@/public/images/team.webp";
import { CheckCircle } from "lucide-react";
import { useLocale } from "next-intl";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

function About() {
  const locale = useLocale();
  const sectionRef = useRef(null);
  const t = useTranslations("About");

  const [activeTab, setActiveTab] = useState(0);

  const items = [
    // {
    //   label: t("mission"),
    //   image: mission,
    //   checklist: [t("mission_description")],
    // },
    {
      label: t.rich("mission", {
        bold: (chunks) => <span className={styles.bold}>{chunks}</span>,
      }),
      image: mission,
      checklist: [
        <span>
          {t.rich("mission_description", {
            bold: (chunks) => <span className={styles.desinalBold}>{chunks}</span>,
          })}
        </span>,
      ],
    },
    {
      label: t("vision"),
      image: vission,
      checklist: [t("vision_description")],
    },
    {
      label: t("team"),
      image: team,
      checklist: [t("team_description")],
    },
  ];

  const TabImage = useCallback(() => {
    return (
      <div
        className={styles.imageWrapper}
        data-aos="fade-top"
        data-aos-duration="2000"
      >
        <Image
          src={items[activeTab].image}
          alt={items[activeTab].label}
          fill
          className={styles.dynamicImage}
          priority
        />
      </div>
    );
  }, [activeTab]);

  return (
    <section className={styles.section} ref={sectionRef} id="about">
      <Container>
        <div className={styles.section__container}>
          <div className="flex flex-wrap md:flex-nowrap items-stretch -mx-4 relative gap-x-14">
            {/* Image side */}
            <div className="w-full md:w-5/12 px-4 mb-8 md:mb-0 flex items-center justify-center">
              <TabImage />
            </div>

            {/* Text Side */}
            <div className="w-full md:w-7/12 px-4 flex flex-col">
              <div className={`${styles.textSide} flex flex-col h-full`}>
                <div className="mb-10">
                  <SectionsHead
                    subtitle={t.rich("subTitle", {
                      bold: (chunks) => (
                        <span className={styles.desinalBold}>{chunks}</span>
                      ),
                    })}
                    // title={t("title")}
                    title={t.rich("title", {
                      bold: (chunks) => (
                        <span className={styles.desinalBold}>{chunks}</span>
                      ),
                    })}
                    description={
                      <>
                        <p className="mb-2 flex gap-2">
                          <CheckCircle size={20} className="shrink-0 mt-2" />
                          {t("description1")}
                        </p>
                        <p className="mb-2 flex gap-2">
                          <CheckCircle size={20} className="shrink-0 mt-2" />
                          {t("description2")}
                        </p>
                        {locale === "ar" && (
                          <p className="mb-2 flex gap-2">
                            <CheckCircle size={20} className="shrink-0 mt-2" />
                            {t("description3")}
                          </p>
                        )}
                      </>
                    }
                  />
                </div>

                {/* Tabs */}
                <div
                  className={`${styles.tabsWrapper} flex-grow`}
                  data-aos="fade-top"
                  data-aos-duration="1000"
                >
                  <Tabs
                    items={items}
                    active={activeTab}
                    setActive={setActiveTab}
                  />
                </div>

                <div
                  className={styles.servicesBtn}
                  data-aos="fade-in"
                  data-aos-duration="2000"
                >
                  <Link href={`/${locale}/#services`}>{t("services")}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div>
          <Image
            className={styles.section__helmet}
            width={348}
            height={205}
            src="/images/cap.webp"
            alt="Helmet image"
          />
        </div> */}
      </Container>
    </section>
  );
}

export default About;
