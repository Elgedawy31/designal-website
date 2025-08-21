import styles from "./sections.module.scss"
function SectionsHead({subtitle,title,description,position,dark = false}) {
  return (
    <div className={`${position ? position : ""} ${dark ? styles.dark : ""}`}>
      <p className={styles.subtitle}>{subtitle}</p>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.description}>
        {description}
      </div>
    </div>
  )
}

export default SectionsHead