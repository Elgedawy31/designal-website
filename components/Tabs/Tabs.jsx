"use client"

import { useState } from "react";
import styles from "./tabs.module.scss"

function Tabs({ items }) {
    const [active, setActive] = useState(0);

    return (
        <div className={styles.tab}>
            {/* Tab list */}
            <div role="tablist" aria-label="Features" className="flex gap-2 overflow-x-auto pb-2">
                {items.map((label, idx) => {
                    const isActive = idx === active;
                    return (
                        <button
                            key={label.label+idx}
                            role="tab"
                            aria-selected={isActive}
                            aria-controls={`panel-${idx}`}
                            id={`tab-${idx}`}
                            onClick={() => setActive(idx)}
                            className={`my-tab ${isActive ? "my-tab-active" : "my-tab-inactive"}`}
                        >
                            {label.label}
                        </button>
                    );
                })}
            </div>
            {/* Tab panels */}
            <div className="mt-4">
                {items.map((content, idx) => (
                    <div
                        key={content.label+idx}
                        id={`panel-${idx}`}
                        role="tabpanel"
                        aria-labelledby={`tab-${idx}`}
                        hidden={idx !== active}
                        className="p-4 my-tab-active rounded-md shadow-sm"
                    >
                        <h3 className="text-lg font-semibold mb-2">{items[content.label]}</h3>
                        <p className="text-gray-600">
                            {content.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Tabs