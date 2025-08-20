import { useTranslations } from "next-intl"
import styles from "./cards.module.scss"
import { Globe, Phone, Mail } from "lucide-react"

function Cards() {
  const t = useTranslations("Contacts");

  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <Globe className={styles.icon} />
        <h3>{t("office")}</h3>
        <p>{t("address")}</p>
      </div>

      <div className={styles.card}>
        <Phone className={styles.icon} />
        <h3>{t("phone")}</h3>
        <p>{t("number")}</p>
      </div>

      <div className={styles.card}>
        <Mail className={styles.icon} />
        <h3>{t("mail")}</h3>
        <p>{t("email")}</p>
      </div>
    </section>
  )
}

export default Cards
