
import styles from "./stats.module.scss";
import { useTranslations } from "next-intl";


function Stats() {
  const t = useTranslations("Stats");

  const statsData = [
    { number: "39,823", label: t("projects") },
    { number: 63, label: t("workers") },
    { number: "22,363", label: t("award") },
    { number: "16726", label: t("Risks") },
  ];

  return (
    <section className={styles.stats}>
      <div>
        <div className={styles.overlay}></div>
        <div className={styles.container}>
          {/* Left Title */}
          <div className={styles.left}  data-aos="fade-left" data-aos-duration="1000">
            <h2>
              {t("title")}
            </h2>
            <div className={styles.line}></div>
          </div>

          {/* Right Stats */}
          <div className={styles.right}>
            {statsData.map((stat, i) => (
              <div key={i} className={styles.statItem} data-aos="fade-bottom" data-aos-duration={`${(i * 200) + 1000}`}>
                <span className={styles.number}>{stat.number}</span>
                <span className={styles.label}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
