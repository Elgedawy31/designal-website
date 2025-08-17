import styles from "./sections.module.scss"
function SectionsHead({subtitle,title,description,position}) {
  return (
    <div className={position ? position :""}>
      <p className={styles.subtitle}>{subtitle}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>
        {description}
      </p>
    </div>
  )
}

export default SectionsHead