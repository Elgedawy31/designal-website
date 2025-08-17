"use client"
import { useState } from "react";
import Image from "next/image";
import { CheckSquare } from "lucide-react";
import styles from "./tabs.module.scss";

function Tabs({ items }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.tab}>
      <div role="tablist" aria-label="Features" className={styles["tab-list"]}>
        {items.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={item.label + idx}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${idx}`}
              id={`tab-${idx}`}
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
          <div
            key={idx}
            id={`panel-${idx}`}
            role="tabpanel"
            aria-labelledby={`tab-${idx}`}
            hidden={idx !== active}
          >
            <div className={styles.panelContent}>
              {/* <Image
                src={content.image}
                alt={content.label}
                width={400}
                height={250}
                className={styles.panelImage}
              /> */}
              <ul className={styles.checkList}>
                {content.checklist.map((point, i) => (
                  <li key={i}>
                    <CheckSquare className={styles.checkIcon} />
                    {point}
                  </li>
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
