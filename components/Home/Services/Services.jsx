import SectionsHead from "@/components/Headers/sections/Sections";
import styles from "./services.module.scss";
import Container from "@/components/layouts/Container/Container";

export default function Services() {
  const cards = [
    {
      title: "What’s Next For Contech & Construction?",
      desc: "As the world slowly starts to shift into Phase Two of the Covid-19 pandemic ...",
      date: "August 16, 2020. 12:15 PM",
      img: "https://placehold.co/1000x600",
    },
    {
      title: "Building The Future Through Architecture",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      date: "August 16, 2020. 12:15 PM",
      img: "https://placehold.co/1000x600",
    },
    {
      title: "Is There Still A Market For Value-Add Construction?",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      date: "August 16, 2020. 12:15 PM",
      img: "https://placehold.co/1000x600",
    },
  ];

  return (
    <section className={styles.container}>
      <Container>
        <SectionsHead
          subtitle="OUR SERVICES"
          title="Where Expertise Meets Every Engine"
          description="Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"
          position="text-center"
        />
        <div className={styles.cards}>
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`${styles.card} ${idx === 1 ? styles.active : ""}`} 
            >
              <div className={styles.card__bg}>
                <img src={card.img} alt="backdrop" />
              </div>
              <span>{card.date}</span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <a href="#" className={styles.readMore}>
                Read More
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
          ))}
        </div>
      </Container>
    </section>
  );
}
