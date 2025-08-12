import Image from "next/image"
import styles from "./loader.module.scss"
import logo from "@/public/images/icon.webp"
import Container from "../layouts/Container/Container"
function Loader() {
    return (
        <section className={styles.loader}>
            <Container className="h-full">
                <Image src={logo.src} width={120} height={85} alt="Designal Logo" aria-label="Designal Logo" />
            </Container>
        </section>
    )
}

export default Loader