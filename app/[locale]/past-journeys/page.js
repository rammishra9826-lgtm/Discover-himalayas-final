import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import PastCard from "@/components/PastCard/PastCard";
import Band from "@/components/Band/Band";

import { PAST } from "@/data/past";
import { IMAGES } from "@/data/images";

import styles from "./past.module.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "PastJourneys",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/past-journeys",
      title,
      description,
    }),
  };
}

export default async function PastJourneysPage() {
  const t = await getTranslations("PastJourneys");

  return (
    <>
      <PageHero
        src={IMAGES.past.heroVideo}
        video
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
      />

      <section>
        <div className="wrap">
          {/* Original client prototype placeholder */}
          <div className="note"></div>

          <div className={styles.grid}>
            {PAST.map((p, i) => (
              <PastCard
                key={p.tour + p.when}
                item={p}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        id="passport"
        className={styles.tight}
      >
        <div className="wrap">
          <Band
            image={{
              src: IMAGES.past.passport,
              label: t("passport.imageLabel"),
              ratio: "4:5",
              tone: "warm",
            }}
          >
            <div className="kicker">
              {t("passport.kicker")}
            </div>

            <h2>{t("passport.title")}</h2>

            <p>{t("passport.paragraph1")}</p>

            <p>{t("passport.paragraph2")}</p>

            <p className="mute">
              {t("passport.milestoneNote")}
            </p>

            <p>
              <Link
                className="more strong"
                href="/journeys"
              >
                {t("passport.cta")} →
              </Link>
            </p>
          </Band>
        </div>
      </section>
    </>
  );
}
