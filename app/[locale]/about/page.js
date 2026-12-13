import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import Steps from "@/components/Steps/Steps";
import Quote from "@/components/Quote/Quote";

import { IMAGES } from "@/data/images";
import styles from "./about.module.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "About",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/about",
      title,
      description,
    }),
  };
}


export default async function AboutPage() {
  const t = await getTranslations("About");
  const tHome = await getTranslations("Home");

  // Translated company values
  const unchanged = [
    {
      title: t("unchanged.personalCare.title"),
      text: t("unchanged.personalCare.text"),
    },
    {
      title: t("unchanged.localPeople.title"),
      text: t("unchanged.localPeople.text"),
    },
    {
      title: t("unchanged.ownRoutes.title"),
      text: t("unchanged.ownRoutes.text"),
    },
  ];

  return (
    <>
      {/* Hero section */}
      <PageHero
        src={IMAGES.about.hero}
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
      />

      {/* Company history */}
      <section>
        <div className={`wrap ${styles.two}`}>
          <div>
            <div className="kicker">
              {t("story.kicker")}
            </div>

            <h2>{t("story.title")}</h2>
          </div>

          <div className={styles.copy}>
            <p>{t("story.paragraph1")}</p>

            <p>{t("story.paragraph2")}</p>

            <p>{t("story.paragraph3")}</p>
          </div>
        </div>
      </section>

      {/* Founder's quotation */}
      <section className={styles.tight}>
        <div className="wrap">
          <Quote cite={t("quote.cite")}>
            {t("quote.text")}
          </Quote>
        </div>
      </section>

      {/* Company values */}
      <section className={styles.tight}>
        <div className="wrap">
          <div className="kicker">
            {t("unchanged.kicker")}
          </div>

          <div style={{ marginTop: 12 }}>
            <Steps items={unchanged} />
          </div>

          <p style={{ marginTop: 32 }}>
            <Link className="more" href="/crew">
              {tHome("people.button")}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
