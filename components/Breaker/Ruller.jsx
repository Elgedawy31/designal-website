import Image from 'next/image'
import ruller from "@/public/images/ruller.webp"
import styles from "./breaker.module.scss"
function Ruller() {
    return (
        <div className={styles.ruller}>
            {/* <Image fill src={ruller.src} alt='ruuler image' /> */}
        </div>
    )
}

export default Ruller