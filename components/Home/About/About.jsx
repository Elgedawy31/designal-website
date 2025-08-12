import Container from '@/components/layouts/Container/Container';
import styles from "./about.module.scss";

function About() {
  return (
    <section className={styles.section} id='about'>
      <Container>
        <div className={styles.section__container}>
          <div className="flex flex-wrap -mx-4 items-center">
            <div className="w-full md:w-6/12 px-4 relative">
              <div className={styles.imgWrapper1}>
                <img
                  src="https://placehold.co/400x300"
                  alt="Car mechanic 1"
                />
              </div>
              <div className={styles.imgWrapper2}>
                <img
                  src="https://placehold.co/400x300"
                  alt="Car mechanic 2"
                />
              </div>
            </div>

            <div className="w-full md:w-6/12 px-4">
              <p className={styles.subtitle}>KNOW ABOUT US</p>
              <h2 className={styles.title}>Where Expertise Meets Every Engine</h2>
              <p className={styles.description}>
                Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce
              </p>

              <ul className={styles.featuresList}>
                <li>Professional Car Repair Services</li>
                <li>A car repair is a service provided to fix</li>
                <li>Get Your Car Fixed Right Away Car Repair</li>
                <li>Quick and Efficient Car Repairs</li>
              </ul>

              <div className={styles.experience}>
                <div className={styles.hex}>
                  <span className={styles.icon}>🔧</span>
                  <strong>25+</strong>
                  <span>Years of experience</span>
                </div>
              </div>

              <button className={styles.readMoreBtn}>READ MORE →</button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default About;
