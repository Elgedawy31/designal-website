import styles from "./contact.module.scss";

export default function Contact() {
  return (
    <section className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.infoSection}>
          <h2>Let’s Talk</h2>
          <p>
            We’d love to hear from you! Fill in the form or reach us directly through the details below.
          </p>

          <div className={styles.contactCards}>
            <div className={styles.card}>
              <span className={styles.icon}>
                📞
              </span>
              <div>
                <h4>Call Us</h4>
                <p>+20 123 456 789</p>
              </div>
            </div>

            <div className={styles.card}>
              <span className={styles.icon}>
                📧
              </span>
              <div>
                <h4>Email Us</h4>
                <p>hello@example.com</p>
              </div>
            </div>

            <div className={styles.card}>
              <span className={styles.icon}>
                📍
              </span>
              <div>
                <h4>Visit Us</h4>
                <p>123 Main Street, Cairo</p>
              </div>
            </div>
          </div>
        </div>

        <form className={styles.form}>
          <div className={styles.row}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
          </div>
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
