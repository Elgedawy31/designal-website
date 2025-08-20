"use client";
import { useState } from "react";
import styles from "./services.module.scss";
import SectionsHead from "@/components/Headers/sections/Sections";
import { Gamepad, Hammer, PaintbrushVertical } from "lucide-react";

const servicesData = [
  {
    icon: <PaintbrushVertical />,
    title: "Design - Build",
    description:
    "We offer complete design-build services, managing both design and construction for seamless execution.",
  },
  {
    icon: <Hammer />,
    title: "Pre Construction",
    description:
    "Our team assists in the early planning stages, providing cost estimates, scheduling, and feasibility studies.",
  },
  {
    icon: <Gamepad />,
    title: "Virtual Construction",
    description:
    "Using cutting-edge BIM and virtual modeling, we anticipate issues before construction begins.",
  },
  {
    icon: <PaintbrushVertical />,
    title: "Contracting",
    description:
    "We manage projects with a strong focus on quality, time efficiency, and budget control.",
  },
  {
    icon: <PaintbrushVertical />,
    title: "Pre Fabrication",
    description:
      "Our prefabrication solutions reduce waste, improve efficiency, and speed up construction timelines.",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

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
        <h2>Capabilities Deliver <br /> Optimal Results</h2>
        <ul className={styles.menuList}>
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
        <p>
          Our diverse <a href="#">portfolio</a> represents decades of construction
          experience backed by a passion for quality, outstanding client
          <strong>service</strong> industry technologies.
        </p>
      </div>

      {/* Right Content Box */}
      <div className={styles.contentBox}>
        <h2><span>{servicesData[activeIndex].title}</span> {servicesData[activeIndex].icon}</h2>
        <p>{servicesData[activeIndex].description}</p>
        <ul className={styles.detailList}>
          <li>General Contracting</li>
          <li>Pre-Construction</li>
          <li>Design–Build</li>
          <li>24-Hour Maintenance</li>
          <li>Non-Profit</li>
          <li>Repairing Building</li>
          <li>Renovation</li>
        </ul>

      </div>
    </section>
  );
}
