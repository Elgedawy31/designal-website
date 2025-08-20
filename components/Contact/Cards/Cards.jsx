import styles from "./cards.module.scss"
import { Globe, Phone, Mail } from "lucide-react"

function Cards() {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        <Globe className={styles.icon} />
        <h3>Head Office</h3>
        <p>228 Cardigan Road, Leeds<br />Geneva Switzerland</p>
      </div>

      <div className={styles.card}>
        <Phone className={styles.icon} />
        <h3>Phones</h3>
        <p>+1 (850) 344 0 66<br />Dial #20</p>
      </div>

      <div className={styles.card}>
        <Mail className={styles.icon} />
        <h3>Write Us</h3>
        <p>info@consto.co.uk<br />for all purpose</p>
      </div>
    </section>
  )
}

export default Cards
