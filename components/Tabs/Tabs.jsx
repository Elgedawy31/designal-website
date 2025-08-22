// Tabs.jsx
"use client"
import styles from "./tabs.module.scss";

function Tabs({ items, active, setActive }) {
  return (
    <div className={styles.tab}>
      <div role="tablist" className={styles["tab-list"]}>
        {items.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={idx}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(idx)}
              className={`${styles["my-tab"]} ${isActive ? styles["my-tab-active"] : styles["my-tab-inactive"]}`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className={styles["tab-panels"]}>
        {items.map((content, idx) => (
          <div key={idx} hidden={idx !== active}>
            <div className={styles.panelContent}>
              <ul className={styles.checkList}>
                {content.checklist.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tabs;
