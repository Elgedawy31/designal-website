"use client"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";  // ✅ بدل "swiper/modules"
import "swiper/css";
import "swiper/css/navigation";

import styles from "./projects.module.scss";
import Container from "@/components/layouts/Container/Container";
import SectionsHead from "@/components/Headers/sections/Sections";
import Image from "next/image";

function Projects() {
    const projects = [
        {
            title: "Robotics Development",
            category: "Automation",
            img: "https://placehold.co/600x400?text=Robotics",
        },
        {
            title: "Welding Process",
            category: "Industrial",
            img: "https://placehold.co/600x400?text=Welding",
        },
        {
            title: "Factory Machines",
            category: "Engineering",
            img: "https://placehold.co/600x400?text=Factory",
        },
        {
            title: "Metal Fabrication",
            category: "Construction",
            img: "https://placehold.co/600x400?text=Fabrication",
        },
        {
            title: "Pipeline Inspection",
            category: "Maintenance",
            img: "https://placehold.co/600x400?text=Pipeline",
        },
    ];

    return (
        <section className={styles.container} id="projects">
            <Container>
                <div className={styles.content}>
                    <SectionsHead
                        subtitle="OUR PROJECTS"
                        title="Where Expertise Meets Every Engine"
                        // description="Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"
                        position="text-center"
                        dark={true}
                    />
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            nextEl: ".custom-next",
                            prevEl: ".custom-prev",
                        }}
                        spaceBetween={30}
                        slidesPerView={3}
                        loop={true}
                        breakpoints={{
                            320: { slidesPerView: 1 },
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className={styles.slider}
                    >
                        {projects.map((proj, idx) => (
                            <SwiperSlide key={idx}>
                                <div className={styles.card}>
                                    <Image fill src={proj.img} alt={proj.title} />
                                    <div className={styles.overlay}>
                                        <h3>{proj.title}</h3>
                                        <span>{proj.category}</span>
                                        <a href="#" className={styles.viewBtn}>
                                            View Project
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M5 12h14" />
                                                <path d="m12 5 7 7-7 7" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className={styles.customNav}>
                        <div className={`custom-prev ${styles.navBtn}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </div>
                        <div className={`custom-next ${styles.navBtn}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 6l6 6-6 6" />
                            </svg>
                        </div>
                    </div>

                </div>
            </Container>
            <div className={styles.container__backdrop}></div>
            <div className={styles.container__logodrop}></div>
        </section>
    );
}

export default Projects;
