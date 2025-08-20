import Image from "next/image"
import styles from "./loader.module.scss"
import logo from "@/public/images/icon.webp"

export default function Loader() {

  return (
    <div className={styles.loader} role="status" aria-label="Loading website">
      <div className={styles.logoWrapper}>
        <Image
          src={logo}
          alt="Designal Logo"
          width={120}
          height={85}
          priority
        />
      </div>
    </div>
  )
}
