import React from 'react';
import styles from './terms.module.scss';
import { useTranslations } from 'next-intl';

function Terms() {
    const t = useTranslations("Terms");

    return (
        <section className={styles.section}>
            {/* <h1>{t("title")}</h1> */}
            <div className={styles.terms}>
                <p>{t("intro")}</p>

                <h2>{t("acceptableUse.title")}</h2>
                <p>{t("acceptableUse.text")}</p>

                <h2>{t("intellectualProperty.title")}</h2>
                <p>{t("intellectualProperty.text")}</p>

                <h2>{t("license.title")}</h2>
                <p>{t("license.text")}</p>
                <ul>
                    <li>{t("license.list.0")}</li>
                    <li>{t("license.list.1")}</li>
                    <li>{t("license.list.2")}</li>
                    <li>{t("license.list.3")}</li>
                    <li>{t("license.list.4")}</li>
                    {/* <li>{t("license.list.5")}</li> */}
                </ul>

                <h2>{t("privacy.title")}</h2>
                <p>{t("privacy.text")}</p>

                <h2>{t("disclaimer.title")}</h2>
                <p>{t("disclaimer.text")}</p>

                <h2>{t("liability.title")}</h2>
                <p>{t("liability.text")}</p>

                <h2>{t("accuracy.title")}</h2>
                <p>{t("accuracy.text")}</p>

                <h2>{t("links.title")}</h2>
                <p>{t("links.text")}</p>

                <h2>{t("indemnification.title")}</h2>
                <p>{t("indemnification.text")}</p>

                <h2>{t("termination.title")}</h2>
                <p>{t("termination.text")}</p>

                <h2>{t("modifications.title")}</h2>
                <p>{t("modifications.text")}</p>

                <h2>{t("law.title")}</h2>
                <p>{t("law.text")}</p>

                <h2>{t("compliance.title")}</h2>
                <p>{t("compliance.text")}</p>

                <h2>{t("contact.title")}</h2>
                <p>{t("contact.text")} <a href="mailto:contactus@designal.cc">contactus@designal.cc</a></p>
            </div>
        </section>
    );
}

export default Terms;
