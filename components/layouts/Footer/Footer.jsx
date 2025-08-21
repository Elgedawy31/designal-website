"use client"
import styles from "./footer.module.scss"
import { FaWhatsapp, FaInstagram, FaXTwitter, FaLinkedinIn, FaFacebookF, FaYoutube } from "react-icons/fa6"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import Image from "next/image";
import lightlogo from "@/public/images/logolight.webp"
import { useTranslations } from "next-intl";

function Footer() {
  // const t = useTranslations("Footer")
  function openScial(link) {
    window.open(link, '_blank');
  }
  return (
    <footer className={styles.footer} dir="ltr">
      <div className={styles.container}>
        {/* Column 1 */}
        <div className={styles.col}>
          <h2 className={styles.logo}>
            <Image src={lightlogo.src} width={120} height={60} alt="logo" />
          </h2>
          <p>
            We give value to the excellence and top class engineers, but in terms
            of accurate service.
          </p>
          <a href="#" className={styles.readMore}>Read More »</a>
          <div className={styles.socials}>
            <FaWhatsapp onClick={()=>openScial("https://wa.me/201501060885")} size={20} />
            <FaInstagram onClick={()=>openScial("https://www.instagram.com/domapphub/")} size={20} />
            <FaXTwitter onClick={()=>openScial("https://x.com/DomAppHub")} size={20} />
            <FaLinkedinIn onClick={()=>openScial("https://www.linkedin.com/company/domapphub/")} size={20} />
            <FaFacebookF onClick={()=>openScial("https://www.facebook.com/profile.php?id=61562183760906")} size={20} />
            <FaYoutube onClick={()=>openScial("https://www.youtube.com/@DomAppHub")} size={20} />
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
            <li><MapPin size={18} /> Lorance 542B, Tailstoi Town<br />5248 MT, Wordwide Country</li>
            <li><Phone size={18} /> 01865 524 8503</li>
            <li><Mail size={18} /> Info@Woodworkshop.Com</li>
            <li><Clock size={18} /> Mon - Sat : 9am to 6pm</li>
          </ul>
        </div>
      </div>

      <div className={styles.copy}>
        <p>Copyright © 2025 Industx WP Theme demo. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
