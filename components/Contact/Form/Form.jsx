import styles from "./form.module.scss"

function Form() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        {/* Left Side */}
        <div className={styles.textBlock}>
          <span className={styles.subTitle}>Contact Information</span>
          <h2>
            CONTACT US TODAY <br /> AND LET’S BRING <br /> YOUR VISION TO LIFE
          </h2>

          <p><strong>hotline:</strong><br />+(469) 537-2410</p>
          <p><strong>email:</strong><br /> structa@mail.com</p>
          <p><strong>location:</strong><br /> 123 Main Street New York, NY 10001</p>
        </div>

        {/* Right Side */}
        <form className={styles.form}>
          <h3>SEND US MESSAGE</h3>
          <div className={styles.row}>
            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Phone" />
          </div>
          <input type="email" placeholder="Email" />
          <select>
            <option>Service type</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Other</option>
          </select>
          <div className={styles.row}>
            <input type="text" placeholder="Budget" />
            <input type="text" placeholder="Size (SQFT)" />
          </div>
          <textarea placeholder="Message"></textarea>
          <button type="submit">send message</button>
        </form>
      </div>
    </section>
  )
}

export default Form
