import styles from "./subheader.module.scss"
import Container from "@/components/layouts/Container/Container"

function SubHeader() {
    return (
        <section className={styles.subHeader}>
            <Container>
                <div className={styles.overlay}>
                    <h1>CONTACT</h1>
                    <p>Small Programs Perfect For Beginners To Get Started With Personal Growth</p>
                </div>
            </Container>
            <div className={styles.backdrop}></div>
        </section>
    )
}

export default SubHeader
