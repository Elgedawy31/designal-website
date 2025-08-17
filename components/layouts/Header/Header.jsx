import Image from "next/image"
import Container from "../Container/Container"
import { nav } from "@/data/layout"
import Link from "next/link"
import styles from "./header.module.scss"

function Header() {
    return (
        <header className={styles.header}>
            <Container>
                <div className={styles.header__container}>
                    {/* ------------logo----------- */}
                    <Link href={"/"} className={styles.header__container__logo}>
                        <Image  src={nav.logo.src} width={100} height={32} alt="Designal Logo" aria-label="Designal Logo" />
                        <div className={styles.header__container__logo__back}></div>
                    </Link>

                    {/* ------------nav------------ */}
                    <nav className={styles.header__container__nav}>
                        {nav.links.map((item, index) => (
                            <Link href={item.path} key={index} >
                                {item.label.toUpperCase()}
                            </Link>
                        ))}
                    </nav>
                </div>
            </Container>
        </header >
    )
}

export default Header