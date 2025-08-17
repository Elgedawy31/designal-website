import styles from "./container.module.scss"
function Container({ children ,screen = false }) {
    return (
        <div className={`${styles.container} ${screen && styles.screen}`}>{children}</div>
    )
}

export default Container