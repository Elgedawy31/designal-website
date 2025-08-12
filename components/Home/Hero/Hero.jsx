import Container from "@/components/layouts/Container/Container";
import styles from "./hero.module.scss";
import logo from "@/public/images/3dlogo.webp"
import buildings from "@/public/images/buildings.webp"
import Image from "next/image";
import SplitText from "@/components/Bits/SplitText";
import CardSwap, { Card } from "@/components/Bits/CardSwap";
import Loader from "@/components/loader/Loader";
function Hero() {
    return (
        <section className={styles.section}>

            <div className={styles.section__building}></div>
            <div className={styles.section__backdrop}></div>
            <div className={styles.section__side}>
                <Image src={logo.src} width={300} height={300} alt="designal logo" />
            </div>

            <div style={{ height: '600px', position: 'relative' }}>
                <CardSwap
                    cardDistance={60}
                    verticalDistance={70}
                    delay={5000}
                    pauseOnHover={false}
                >
                    <Card>
                        <img src="https://placehold.co/600x400" />
                    </Card>
                    <Card>
                        <img src="https://placehold.co/600x400" />
                    </Card>
                    <Card>
                        <img src="https://placehold.co/600x400" />
                    </Card>
                </CardSwap>
            </div>
            {/* <SplitText
                text="Hello, GSAP!"
                className="text-2xl font-semibold text-center"
                delay={100}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
            // onLetterAnimationComplete={handleAnimationComplete}
            /> */}
            {/* <Image src={buildings.src} quality={100} fill={true} alt="designal logo" /> */}
            <Container>
            </Container>
            <Loader />
        </section>
    )
}

export default Hero