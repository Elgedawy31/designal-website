import SectionsHead from "@/components/Headers/sections/Sections";
import styles from "./contact.module.scss";

export default function Contact() {
  return (
    <section className={styles.contact}>
      <div className={styles.container}>

        {/* Form Section */}
        <div className={styles.formCard}>
          <h2>Let's start talking with us</h2>
          <form>
            <div className={styles.row}>
              <div className={styles.field}>
                <label>Name</label>
                <input type="text" placeholder="Name" required />
              </div>
              <div className={styles.field}>
                <label>Company</label>
                <input type="text" placeholder="Company" required />
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label>Phone</label>
                <input type="text" placeholder="Phone" required />
              </div>
              <div className={styles.field}>
                <label>Email</label>
                <input type="email" placeholder="Email" required />
              </div>
            </div>

            <div className={styles.field}>
              <label>Departments</label>
              <select>
                <option>Technology</option>
                <option>Support</option>
                <option>Sales</option>
              </select>
            </div>

            <div className={styles.field}>
              <label>Message</label>
              <textarea placeholder="Message" rows={4} required></textarea>
            </div>

            <button type="submit">Book Now!</button>
          </form>
        </div>

        {/* Info Section */}
        <div className={styles.infoSection}>
          <SectionsHead
            subtitle="ABOUT DESIGNAL"
            title="Where Expertise Meets Every Engine"
            description="Et purus duis sollicitudin dignissim habitant. Egestas nulla quis venenatis cras sed eu massa eu faucibus. Urna fusce"
          />

          <div className={styles.feature}>
            <span className={styles.icon}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
            <div>
              <h4>Professional Expert</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>

          <div className={styles.feature}>
            <span className={styles.icon}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
            <div>
              <h4>Technology & Innovations</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>

          <div className={styles.feature}>
            <span className={styles.icon}><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
            <div>
              <h4>Premium Support</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
