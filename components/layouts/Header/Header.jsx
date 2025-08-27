import Image from "next/image";
import Container from "../Container/Container";
import { nav } from "@/data/layout";
import Link from "next/link";
import styles from "./header.module.scss";
import HeaderContainer from "./Container";
import LanguageSelector from "@/components/Language/LaguageSelector";
import { useTranslations } from "next-intl";
import { useLocale } from 'next-intl';

function Header() {
  const locale = useLocale();
  const t = useTranslations("Header");

  console.log(locale)
  return (
    <HeaderContainer>
      <header className={styles.header} dir="ltr" id="main-header">
        <Container>
          <div className={styles.header__container}>

            {/* ------------logo----------- */}
            <Link href={`/${locale}`} className={styles.header__container__logo}>
              <Image
                src={nav.logo_light.src}
                width={60}
                height={42}
                alt="Designal Logo"
                className={`${styles.logoLight}`}
              />
              <Image
                src={nav.logo.src}
                width={60}
                height={42}
                alt="Designal Logo"
                className={`${styles.logoDark}`}
              />
            </Link>

            {/* ------------nav------------ */}
            <nav className={styles.header__container__nav} >
              <div dir={locale === "ar" ? "rtl" : "ltr"}>
              {nav.links.map((item, index) => (
                <Link href={`/${locale}/${item.path}`} key={index}>
                  {t(item.label).toUpperCase()}
                </Link>
              ))}
              </div>
              <LanguageSelector />
            </nav>
          </div>
        </Container>
      </header>
    </HeaderContainer>
  );
}

export default Header;
