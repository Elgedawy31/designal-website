"use client";
import { useEffect, useRef } from "react";
import Container from "@/components/layouts/Container/Container";
import Tabs from "@/components/Tabs/Tabs";
import SectionsHead from "@/components/Headers/sections/Sections";
import styles from "./about.module.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import helemet from "@/public/images/cap.webp"

gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(
      "img, .text-side, .tabs, .experience, .readMoreBtn"
    );
    gsap.fromTo(
      elements,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  const items = [
    {
      label: "TECHNOLOGY",
      image: "/images/building1.webp",
      checklist: [
        "Intentional development authority",
        "Stylistic formula method",
        "Royal ability to listen design"
      ]
    },
    {
      label: "MATERIALS",
      image: "/images/building2.webp",
      checklist: [
        "High quality materials",
        "Eco friendly approach",
        "Durable constructions"
      ]
    },
    {
      label: "APPROVED",
      image: "/images/building3.webp",
      checklist: [
        "Government approved",
        "Certified engineers",
        "Trusted worldwide"
      ]
    }
  ]


  return (
    <section className={styles.section} ref={sectionRef} id="about">
      <Container>
        <div className={styles.section__container}>
          <div className="flex flex-wrap md:flex-nowrap items-stretch -mx-4 relative gap-x-14">
            {/* Image */}
            <div className="w-full md:w-5/12 px-4 mb-8 md:mb-0">
              <div className={styles.imgWrapper1}>
                <img
                  src="https://placehold.jp/500x700.png"
                  alt="About Designal"
                />
              </div>
            </div>

            {/* Text Side */}
            <div className="w-full md:w-7/12 px-4 flex flex-col">
              <div className={`${styles.textSide} flex flex-col h-full`}>
                <div className="mb-10">
                  <SectionsHead
                    subtitle={"ABOUT DESIGNAL"}
                    title={"Where Expertise Meets Every Engine"}
                    description={
                      "Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"
                    }
                  />
                </div>

                {/* Tabs */}
                <div className={`${styles.tabsWrapper} flex-grow`}>
                  <Tabs items={items} />
                </div>

                <div className={styles.servicesBtn}>
                  <a href="#services">Explore Our Services</a>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div>
          <Image className={styles.section__helmet} width={348} height={205} src="/images/cap.webp" alt="Helmet image" />
        </div>
      </Container>
      {/* <div className={styles.section__backdrop}></div> */}
    </section>
  );
}

export default About;
