import Image from 'next/image'
import city from "@/public/images/city.webp"
import styles from "./breaker.module.scss"
function City() {
    return (
        <div className={styles.container}>
            <div className={styles.city}>
                <Image fill src={city.src} alt='ruuler image' />
            </div>
        </div>
    )
}

export default City