import { useTranslations } from "next-intl"
import styles from "./cards.module.scss"
import { Globe, Phone, Mail } from "lucide-react"
import { useLocale } from 'next-intl';

function Cards() {
    const locale = useLocale();

  const t = useTranslations("Contacts");
  return (
    <section className={styles.section} style={{textAlign: locale == "ar" ? "right" : "left"}}>
      <div className={styles.card} data-aos="fade-up" data-aos-duration="1000">
        <Globe className={styles.icon} />
        <h3>{t("office")}</h3>
        <p>{t("address")}</p>
      </div>

      <div className={styles.card} data-aos="fade-up" data-aos-duration="2000">
        <Phone className={styles.icon} />
        <h3>{t("phone")}</h3>
        <p dir="ltr">{t("number")}</p>
      </div>

      <div className={styles.card} data-aos="fade-up" data-aos-duration="3000">
        <Mail className={styles.icon} />
        <h3>{t("mail")}</h3>
        <p>{t("email")}</p>
      </div>
    </section>
  )
}

export default Cards
