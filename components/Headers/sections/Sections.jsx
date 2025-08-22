import styles from "./sections.module.scss"
function SectionsHead({subtitle,title,description,position,dark = false}) {
  return (
    <div className={`${position ? position : ""} ${dark ? styles.dark : ""}`}>
      <p className={styles.subtitle} data-aos="fade-left" data-aos-duration="1000">{subtitle}</p>
      <h2 className={styles.title} data-aos="fade-left" data-aos-duration="1500">{title}</h2>
      <div className={styles.description} data-aos="fade-left" data-aos-duration="2000">
        {description}
      </div>
    </div>
  )
}

export default SectionsHead