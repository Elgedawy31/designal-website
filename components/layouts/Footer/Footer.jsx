"use client";
import styles from "./footer.module.scss";
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa6";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Image from "next/image";
import logo from "@/public/images/logo.webp";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useLocale } from "next-intl";

function Footer() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  const ts = useTranslations("Services");

  function openScial(link) {
    window.open(link, "_blank");
  }
  const contactSlice = t.raw("contact.slice");

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Column 1 */}
        <div className={styles.col}>
          <h2 className={styles.logo}>
            <Image src={logo.src} width={120} height={60} alt="logo" />
          </h2>
          <p>{t("description")}</p>
          {/* <a href="#" className={styles.readMore}>{t("readMore")}</a> */}
          <div className={styles.socials}>
            <FaWhatsapp
              onClick={() => openScial("https://wa.me/201558651040")}
              size={20}
            />
            {/* <FaInstagram onClick={() => openScial("https://www.instagram.com/domapphub/")} size={20} /> */}
            {/* <FaXTwitter onClick={() => openScial("https://x.com/DomAppHub")} size={20} /> */}
            <FaLinkedinIn
              onClick={() =>
                openScial(
                  "https://www.linkedin.com/company/designal-engineering"
                )
              }
              size={20}
            />
            <FaFacebookF
              onClick={() =>
                openScial(
                  "https://www.facebook.com/p/Designal-Engineering-61567060932336"
                )
              }
              size={20}
            />
            <FaYoutube
              // onClick={() => openScial("https://www.youtube.com/@DomAppHub")}
              size={20}
            />
          </div>
        </div>

        {/* Column 2 */}
        <div className={styles.col}>
          <h3>{t("solutionsTitle")}</h3>
          <ul>
            <li>
              <Link href={`/${locale}?active=design#services`}>
                - {ts("service1")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=construction#services`}>
                - {ts("service2")}
              </Link>
            </li>

            {/* <li>
              <Link href={`/${locale}?active=training#services`}>
                - {ts("service3")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=cabling#services`}>
                - {ts("service4")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=maintenance#services`}>
                - {ts("service5")}
              </Link>
            </li> */}

            <li>
              <Link href={`/${locale}?active=planning#services`}>
                - {ts("service6")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=consulting#services`}>
                - {ts("service7")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=computational-design#services`}>
                - {ts("service8")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=Risk-Assessment#services`}>
                - {ts("service9")}
              </Link>
            </li>

            <li>
              <Link href={`/${locale}?active=Quality-Control#services`}>
                - {ts("service10")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className={styles.col}>
          <h3>{t("quickLinksTitle")}</h3>
          <ul>
            <li>
              <Link href={`/${locale}/#about`}>
                {" "}
                - {t("quickLinks.about")}{" "}
              </Link>
            </li>
            {/* <li>- {t("quickLinks.news")}</li> */}
            <li>
              <Link href={`/${locale}/contact`}>
                {" "}
                - {t("quickLinks.quote")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact/#faq`}>
                {" "}
                - {t("quickLinks.faq")}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/terms`}>- {t("quickLinks.terms")}</Link>
            </li>
            <li>
              <Link href={`/${locale}/privacy`}>
                {" "}
                - {t("quickLinks.privacy")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className={styles.col}>
          <h3>{t("communityTitle")}</h3>
          <ul>
            <li>
              <Link href={`/${locale}/#about`}> - {t("community.blog")} </Link>
            </li>
          </ul>
        </div>

        {/* Column 5 */}
        <div className={styles.col}>
          <h3>{t("contactTitle")}</h3>
          <ul className={styles.contactInfo}>
            <li>
              <MapPin size={18} className="mb-1" />

              <div className="">
                {contactSlice.map((item, index) => (
                  <div key={index}>
                    <p className="font-semibold text-base m-0 p-0">{item.country}</p>

                    <ul className="list-none">
                      {item.addresses.map((address, addrIndex) => (
                        <li
                          key={addrIndex}
                          className="text-sm font-light before:content-['-'] before:mr-2 m-0 p-0"
                        >
                          {address}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>

            <li >
              <FaWhatsapp size={20}  />
              <span className="mt-1" dir="ltr">{t("contact.phone")}</span>
            </li>




            <li>
              <Mail size={20} />
              <a className="mt-1" href={`mailto:${t("contact.email")}`}>{t("contact.email")}</a>
            </li>

            <li>
              <Clock size={20} /> 

              <span className="mt-1">{t("contact.hours")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.copy}>
        ©{new Date().getFullYear()} <b>DESIGNAL</b> ENGINEERING {t("copy")}
      </div>
    </footer>
  );
}

export default Footer;
