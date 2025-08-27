import { useTranslations } from "next-intl";
import styles from "./note.module.scss";
import Link from "next/link";
import { useLocale } from 'next-intl';


function Note() {
  const locale = useLocale();

  const t = useTranslations("Note");
  return (
    <section className={styles.noteSection}>
      <div className={styles.overlay}></div>
      <div className={styles.content} data-aos="fade-top" data-aos-duration="1500">
        <h2>{t("title")}</h2>
        <Link href={`/${locale}/contact`} className={styles.ctaButton}>
          {t("btn")} <span>↗</span>
        </Link>
      </div>
    </section>
  );
}

export default Note;
