import { useTranslations } from "next-intl";
import styles from "./form.module.scss";
import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import {
  FaWhatsapp,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";

function Form() {
  const t = useTranslations("Contacts");
  const tf = useTranslations("Contacts.form");
  const ts = useTranslations("Services");

  const tA = useTranslations("Footer");

  const contactSlice = tA.raw("contact.slice");

  return (
    <section className={styles.section} id="form">
      <div className={styles.content}>
        {/* Left Side */}
        <div className={styles.textBlock}>
          <span
            className={styles.subTitle}
            data-aos="fade-top"
            data-aos-duration="500"
          >
            {t("subtitle")}
          </span>

          <h2 data-aos="fade-top" data-aos-duration="1000">
            {t("title")
              .split("--")
              .map((item, idx) => (
                <span key={idx}>
                  {item}
                  <br />
                </span>
              ))}
          </h2>

          <div className={styles.cards}>
            <div
              className={styles.card}
              data-aos="fade-down"
              data-aos-duration="1000"
            >
              <div className={styles.icon}>
                <Mail size={22} />
              </div>
              <div>
                <strong>{t("mail")}</strong>
                <p>{t("email")}</p>
              </div>
            </div>

            <div
              className={styles.card}
              data-aos="fade-down"
              data-aos-duration="2000"
            >
              <div className={styles.icon}>
                <MapPin size={22} />
              </div>
              <div>
                <strong>{t("office")}</strong>
                {contactSlice.map((item, index) => (
                  <div key={index}>
                    <p className="font-semibold text-base">{item.country}</p>

                    <ul className="list-none mt-1 space-y-1">
                      {item.addresses.map((address, addrIndex) => (
                        <li
                          key={addrIndex}
                          className="text-sm font-light before:content-['-'] before:mr-2 mb-2"
                        >
                          {address}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={styles.card}
              data-aos="fade-down"
              data-aos-duration="3000"
            >
              <div className={styles.icon}>
                <Phone size={22} />
              </div>
              <div>
                <strong>{t("phone")}</strong>
                <p dir="ltr">{t("number")}</p>
              </div>
            </div>

            <div
              className={styles.card}
              data-aos="fade-down"
              data-aos-duration="4000"
            >
              <div className={styles.icon}>
                <Share2 size={22} />
              </div>
              <div>
                <strong>{t("social")}</strong>
                <div className={styles.socials}>
                  <a
                    href="https://wa.me/201558651040"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp size={20} />
                  </a>
                  {/* <a href="https://www.instagram.com/domapphub/" target="_blank" rel="noopener noreferrer"><FaInstagram size={20} /></a> */}
                  {/* <a href="https://x.com/DomAppHub" target="_blank" rel="noopener noreferrer"><FaXTwitter size={20} /></a> */}
                  <a
                    href="https://www.linkedin.com/company/designal-engineering"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaLinkedinIn size={20} />
                  </a>
                  <a
                    href="https://www.facebook.com/p/Designal-Engineering-61567060932336"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaFacebookF size={20} />
                  </a>
                  <FaYoutube size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <form
          className={styles.form}
          data-aos="fade-left"
          data-aos-duration="1000"
        >
          <h3>{tf("heading")}</h3>
          <div className={styles.row}>
            <input type="text" placeholder={tf("name")} />
            <input type="text" placeholder={tf("phone")} />
          </div>
          <input type="email" placeholder={tf("email")} />
          <select>
            <option>{ts("service1")}</option>
            <option>{ts("service2")}</option>
            {/* <option>{ts("service3")}</option>
            <option>{ts("service4")}</option>
            <option>{ts("service5")}</option> */}
            <option>{ts("service6")}</option>
            <option>{ts("service7")}</option>
            <option>{ts("service8")}</option>
            <option>{ts("service9")}</option>
            <option>{ts("service10")}</option>
          </select>
          <input type="text" placeholder={tf("company")} />
          <input type="text" placeholder={tf("subject")} />
          <textarea placeholder={tf("message")}></textarea>
          <button type="submit">{tf("submit")}</button>
        </form>
      </div>
    </section>
  );
}

export default Form;
