"use client"
import { useEffect, useState } from "react"
import styles from "./header.module.scss"

function Container({children}) {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50)
        window.addEventListener("scroll", onScroll)
        return () => window.removeEventListener("scroll", onScroll)
    }, [])
    return (
        <div className={`${scrolled ? styles.scrolled : ""} ${styles.header__client}`}>
            {children}
        </div>
    )
}

export default Container