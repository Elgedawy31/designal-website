"use client";

import React from "react";
import { useTranslations } from "next-intl";
import styles from "./privacy.module.scss";

function Privacy() {
  const t = useTranslations();

  return (
    <section className={styles.privacy}>
      {/* Privacy Policy */}
      {/* <h1>{t("privacy.title")}</h1> */}
      <p>{t("privacy.intro")}</p>

      <h2>{t("privacy.whoWeAre")}</h2>

      <h3>{t("privacy.dataWeCollectTitle")}</h3>
      <p>{t("privacy.personalInformation")}</p>
      <p>{t("privacy.dataCollectedAutomatically")}</p>
      <p>{t("privacy.serviceRelatedData")}</p>

      <h3>{t("privacy.howWeUseTitle")}</h3>
      <p>{t("privacy.provideAndManageServices")}</p>

      
      <p><span>{t("privacy.comTitle")}</span>{t("privacy.communicateWithYou")}</p>

      
      <p><span>{t("privacy.impTitle")}</span>{t("privacy.improveWebsite")}</p>

      
      <p><span>{t("privacy.legaTitle")}</span>{t("privacy.legalObligations")}</p>
      
      <p><span>{t("privacy.marketTitle")}</span>{t("privacy.marketingCommunications")}</p>

      <h3>{t("privacy.legalBasesTitle")}</h3>
      <p><span>{t("privacy.consentTitle")}</span>{t("privacy.consent")}</p>
      <p><span>{t("privacy.contractTitle")}</span>{t("privacy.contractualNecessity")}</p>
      <p><span>{t("privacy.legalTitle")}</span>{t("privacy.legalObligationBasis")}</p>
      <p><span>{t("privacy.legitTitle")}</span>{t("privacy.legitimateInterests")}</p>

      <h3>{t("privacy.sharingTitle")}</h3>
      <p>{t("privacy.sharingData")}</p>
      
      <p><span>{t("privacy.thirdTitle")}</span>{t("privacy.thirdPartyProviders")}</p>
      <p><span>{t("privacy.legalDisTitle")}</span>{t("privacy.legalDisclosures")}</p>
      <p><span>{t("privacy.businessTitle")}</span>{t("privacy.businessPartners")}</p>
      <p><span>{t("privacy.businessTransTitle")}</span>{t("privacy.businessTransfers")}</p>

      <h3>{t("privacy.dataRetentionTitle")}</h3>
      <p>{t("privacy.dataRetention")}</p>

      <h3>{t("privacy.yourRightsTitle")}</h3>
      <p>{t("privacy.rights")}</p>

      <p><span>{t("privacy.rightTitle")}</span>{t("privacy.rightToAccess")}</p>
      <p><span>{t("privacy.rightTo")}</span>{t("privacy.rightToRectification")}</p>
      <p><span>{t("privacy.rightToEras")}</span>{t("privacy.rightToErasure")}</p>
      <p><span>{t("privacy.rightToRes")}</span>{t("privacy.rightToRestrictProcessing")}</p>
      <p><span>{t("privacy.rightToObj")}</span>{t("privacy.rightToObject")}</p>
      <p><span>{t("privacy.rightToPor")}</span>{t("privacy.rightToDataPortability")}</p>
      <p><span>{t("privacy.rightToWith")}</span>{t("privacy.rightToWithdrawConsent")}</p>
      <p><span>{t("privacy.datasecTitle")}</span>{t("privacy.datasec")}</p>
      <p>{t("privacy.internationalTrans")}</p>
      <p>{t("privacy.childPrivacy")}</p>
      <p>{t("privacy.changesPrivacy")}</p>

      {/* Cookie Policy */}
      <h1>{t("cookie.title")}</h1>
      <p>{t("cookie.intro")}</p>
      <p>{t("cookie.whoWeAre")}</p>

      <h3>{t("cookie.whatAreCookies")}</h3>
      <h4>{t("cookie.typesOfCookiesTitle")}</h4>
      <p>{t("cookie.essentialCookies")}</p>
      <p>{t("cookie.performanceAnalyticsCookies")}</p>
      <p>{t("cookie.functionalCookies")}</p>
      <p>{t("cookie.advertisingTargetingCookies")}</p>

      <h3>{t("cookie.howWeUseCookies")}</h3>
      <p>{t("cookie.howWeUseCookies")}</p>

      <h3>{t("cookie.manageCookies")}</h3>
      <p>{t("cookie.manageCookies")}</p>

      <h3>{t("cookie.dataProtection")}</h3>
      <p>{t("cookie.dataProtection")}</p>

      <h3>{t("cookie.changesToPolicy")}</h3>
      <p>{t("cookie.changesToPolicy")}</p>

      {/* Contact */}
      <h2>{t("contact.title")}</h2>
      <p>{t("contact.email")}</p>
      <p>{t("contact.note")}</p>
    </section>
  );
}

export default Privacy;
