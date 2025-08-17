import SectionsHead from "@/components/Headers/sections/Sections";
import styles from "./services.module.scss";
import Image from "next/image";
import SpotlightCard from "@/components/Bits/SpotLightCard";

export default function Services() {
    const cards = [
        { title: "Engineering", desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id officiis consectetur quas sapiente omnis nihil, at mollitia molestias. Minus placeat error, quas ducimus dignissimos ut ex earum illum laboriosam maxime?" },
        { title: "Construction", desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id officiis consectetur quas sapiente omnis nihil, at mollitia molestias. Minus placeat error, quas ducimus dignissimos ut ex earum illum laboriosam maxime?" },
        { title: "Infrastructure", desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id officiis consectetur quas sapiente omnis nihil, at mollitia molestias. Minus placeat error, quas ducimus dignissimos ut ex earum illum laboriosam maxime?" },
    ];
    return (
        <section className={styles.container}>
            <SectionsHead subtitle={"ABOUT DESIGNAL"} title={"Where Expertise Meets Every Engine"} description={"Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"} position={"text-center"} />
            <div className={styles.cards}>
                {cards.map((card, idx) => (
                    <div key={idx} className={styles.card} aria-label="">
                        <img src="https://placehold.co/1000x600" alt="backdrop image" />
                        <div className={styles.card__icon}>
                            <div>
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                    className="lucide lucide-presentation">
                                    <path d="M2 3h20" />
                                    <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
                                    <path d="m7 21 5-5 5 5" />
                                </svg>
                            </div>
                        </div>
                        <h3>{card.title}</h3>
                        <p>{card.desc}</p>

                        {/* زر الريـد مور */}
                        <button className={styles.readMore}>
                            Read More
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                ))}

            </div>
        </section>
    );
}
