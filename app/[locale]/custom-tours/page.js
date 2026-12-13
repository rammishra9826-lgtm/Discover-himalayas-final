import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import Steps from "@/components/Steps/Steps";
import Accordion from "@/components/Accordion/Accordion";
import FadeIn from "@/components/FadeIn/FadeIn";
import CustomCases from "@/components/CustomCases/CustomCases";

import { getCustomFAQ } from "@/data/faq";
import { IMAGES } from "@/data/images";

import styles from "./custom.module.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "CustomTours",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/custom-tours",
      title,
      description,
    }),
  };
}

// Always give each card a clean array of photo paths
const toPhotos = (v) =>
  Array.isArray(v)
    ? v.filter((s) => typeof s === "string" && s)
    : [];

export default async function CustomToursPage() {
  const locale = await getLocale();

  const t = await getTranslations("CustomTours");
  const tHome = await getTranslations("Home");

  // Translated tour planning steps
  const steps = [
    {
      title: t("process.step1.title"),
      text: t("process.step1.text"),
    },
    {
      title: t("process.step2.title"),
      text: t("process.step2.text"),
    },
    {
      title: t("process.step3.title"),
      text: t("process.step3.text"),
    },
  ];

  // Translated custom tour examples
  const caseData = [
    {
      title: t("cases.case1.title"),
      line: t("cases.case1.line"),
      tone: "default",
    },
    {
      title: t("cases.case2.title"),
      line: t("cases.case2.line"),
      tone: "warm",
    },
    {
      title: t("cases.case3.title"),
      line: t("cases.case3.line"),
      tone: "green",
    },
  ];

  // Preserve original photo paths and case order
  const cases = caseData.map((c, i) => ({
    ...c,
    photos: toPhotos(IMAGES.custom.cases?.[i]),
  }));

  // Select FAQs according to the current language
  const customFAQ = getCustomFAQ(locale);

  return (
    <>
      {/* Hero section */}
      <PageHero
        src={IMAGES.custom.hero}
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
        height="min(70vh, 620px)"
      />

      <section>
        <div className="wrap">
          {/* Introduction */}
          <p
            className="lead"
            style={{
              maxWidth: "66ch",
              fontSize: 21,
            }}
          >
            {t("intro")}
          </p>

          {/* Tour planning process */}
          <h2
            style={{
              marginTop: 48,
              marginBottom: 24,
            }}
          >
            {t("process.title")}
          </h2>

          <Steps items={steps} />

          {/* Custom tour examples */}
          <h2 style={{ marginTop: 64 }}>
            {t("cases.title")}
          </h2>

          <div className="note">
            {t("cases.note")}
          </div>

          <FadeIn>
            <CustomCases cases={cases} />
          </FadeIn>

          {/* Frequently asked questions */}
          <h2 style={{ marginTop: 64 }}>
            {t("faq.title")}
          </h2>

          <div
            style={{
              marginTop: 16,
              maxWidth: 860,
            }}
          >
            <Accordion items={customFAQ} />
          </div>

          {/* Closing call to action */}
          <div className={styles.cta}>
            <div>
              <h2 style={{ fontSize: 36 }}>
                {t("cta.title")}
              </h2>

              <p
                className="mute"
                style={{
                  margin: "8px 0 0",
                  maxWidth: "56ch",
                }}
              >
                {t("cta.description")}
              </p>
            </div>

            <Link
              className="btn solid"
              href="/contact?tour=custom"
            >
              {tHome("customTours.startPlanning")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
