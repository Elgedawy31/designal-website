import styles from "./note.module.scss";
import Link from "next/link";

function Note() {
  return (
    <section className={styles.noteSection}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h2>EXCITED TO START YOUR <br /> NEXT CONSTRUCT?</h2>
        <Link href="/contact" className={styles.ctaButton}>
          get a quote <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default Note;
