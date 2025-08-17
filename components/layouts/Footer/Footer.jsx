import styles from "./footer.module.scss"
import { Twitter, Facebook, Linkedin, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react"

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Column 1 */}
        <div className={styles.col}>
          <h2 className={styles.logo}>INDUSTX</h2>
          <p>
            We give value to the excellence and top class engineers, but in terms
            of accurate service.
          </p>
          <a href="#" className={styles.readMore}>Read More »</a>
          <div className={styles.socials}>
            <Twitter size={20} />
            <Facebook size={20} />
            <Linkedin size={20} />
            <Youtube size={20} />
          </div>
        </div>

        {/* Column 2 */}
        <div className={styles.col}>
          <h3>Our Solutions</h3>
          <ul>
            <li>- Power And Energy</li>
            <li>- Oil and Lubricant</li>
            <li>- Material Engineering</li>
            <li>- Mechanical Engineering</li>
            <li>- Chemical Research</li>
            <li>- Alternate Energy</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className={styles.col}>
          <h3>Quick Links</h3>
          <ul>
            <li>- About Us</li>
            <li>- News</li>
            <li>- Testimonials</li>
            <li>- Request A Quote</li>
            <li>- FAQ</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className={styles.col}>
          <h3>Get In Touch</h3>
          <ul className={styles.contactInfo}>
            <li><MapPin size={18}/> Lorance 542B, Tailstoi Town<br/>5248 MT, Wordwide Country</li>
            <li><Phone size={18}/> 01865 524 8503</li>
            <li><Mail size={18}/> Info@Woodworkshop.Com</li>
            <li><Clock size={18}/> Mon - Sat : 9am to 6pm</li>
          </ul>
        </div>
      </div>

      <div className={styles.copy}>
        <p>Copyright © 2025 Industx WP Theme demo. All Rights Reserved.</p>
        <span>Developed by ThemeChampion</span>
      </div>
    </footer>
  )
}

export default Footer
