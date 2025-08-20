import { useTranslations } from "next-intl"
import styles from "./form.module.scss"

function Form() {
  const t = useTranslations("Contacts")
  const tf = useTranslations("Contacts.form") // form translations

  return (
    <section className={styles.section}>
      <div className={styles.content}>
        {/* Left Side */}
        <div className={styles.textBlock}>
          <span className={styles.subTitle}>{t("subtitle")}</span>
          <h2>
            {t("title").split("--").map((item, idx) => (
              <span key={idx}>
                {item}
                <br />
              </span>
            ))}
          </h2>

          <p>
            <strong>{t("phone")}:</strong>
            <br />+(469) 537-2410
          </p>
          <p>
            <strong>{t("mail")}:</strong>
            <br /> structa@mail.com
          </p>
          <p>
            <strong>{t("office")}:</strong>
            <br /> 123 Main Street New York, NY 10001
          </p>
        </div>

        {/* Right Side */}
        <form className={styles.form}>
          <h3>{tf("heading")}</h3>
          <div className={styles.row}>
            <input type="text" placeholder={tf("name")} />
            <input type="text" placeholder={tf("phone")} />
          </div>
          <input type="email" placeholder={tf("email")} />
          <select>
            <option>{tf("serviceType")}</option>
            <option>{tf("serviceResidential")}</option>
            <option>{tf("serviceCommercial")}</option>
            <option>{tf("serviceOther")}</option>
          </select>
          <div className={styles.row}>
            <input type="text" placeholder={tf("budget")} />
            <input type="text" placeholder={tf("size")} />
          </div>
          <textarea placeholder={tf("message")}></textarea>
          <button type="submit">{tf("submit")}</button>
        </form>
      </div>
    </section>
  )
}

export default Form
