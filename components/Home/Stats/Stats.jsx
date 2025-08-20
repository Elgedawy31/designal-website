"use client";
import { useEffect, useState } from "react";
import styles from "./stats.module.scss";

const statsData = [
  { number: 17, label: "Project Completed" },
  { number: 45, label: "Workers Employed" },
  { number: 3, label: "Awards Won" },
];

function Stats() {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    statsData.forEach((stat, index) => {
      let start = 0;
      const end = stat.number;
      const duration = 2000; // 2s
      const increment = end / (duration / 20);

      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(start);
          return newCounts;
        });
      }, 20);
    });
  }, []);

  return (
    <section className={styles.stats}>
      <div>
        <div className={styles.overlay}></div>
        <div className={styles.container}>
          {/* Left Title */}
          <div className={styles.left}>
            <h2>
              Leading the way in building <br />
              and civil construction
            </h2>
            <div className={styles.line}></div>
          </div>

          {/* Right Stats */}
          <div className={styles.right}>
            {statsData.map((stat, i) => (
              <div key={i} className={styles.statItem}>
                <span className={styles.number}>{counts[i]}</span>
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
