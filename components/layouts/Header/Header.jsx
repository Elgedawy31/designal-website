import Image from "next/image";
import Container from "../Container/Container";
import { nav } from "@/data/layout";
import Link from "next/link";
import styles from "./header.module.scss";
import HeaderContainer from "./Container";
import LanguageSelector from "@/components/Language/LaguageSelector";
import { useTranslations } from "next-intl";

function Header() {
  const t = useTranslations("Header")
  return (
    <HeaderContainer>
      <header className={styles.header} dir="ltr" id="main-header">
        <Container>
          <div className={styles.header__container}>

            {/* ------------logo----------- */}
            <Link href={"/"} className={styles.header__container__logo}>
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
            <nav className={styles.header__container__nav}>
              {nav.links.map((item, index) => (
                <Link href={item.path} key={index}>
                  {t(item.label).toUpperCase()}
                </Link>
              ))}
              <LanguageSelector />
            </nav>
          </div>
        </Container>
      </header>
    </HeaderContainer>
  );
}

export default Header;
