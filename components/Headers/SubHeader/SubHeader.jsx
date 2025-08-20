import styles from "./subheader.module.scss"
import Container from "@/components/layouts/Container/Container"

function SubHeader({title , description}) {
    return (
        <section className={styles.subHeader}>
            <Container>
                <div className={styles.overlay}>
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
            </Container>
            <div className={styles.backdrop}></div>
        </section>
    )
}

export default SubHeader
