import { useTranslations } from "next-intl";
import styles from "./note.module.scss";
import Link from "next/link";

function Note() {
  const t = useTranslations("Note");
  return (
    <section className={styles.noteSection}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h2>{t("title")}</h2>
        <Link href="/contact" className={styles.ctaButton}>
          {t("btn")} <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default Note;
