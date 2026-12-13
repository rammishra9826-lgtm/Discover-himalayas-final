import { getPageSeo } from "@/data/seo";
import { getTranslations } from "next-intl/server";
import PageHero from "@/components/PageHero/PageHero";
import UpcomingCard from "@/components/UpcomingCard/UpcomingCard";
import FadeIn from "@/components/FadeIn/FadeIn";
import { ORDER } from "@/data/tours";
import { IMAGES } from "@/data/images";
import styles from "./journeys.module.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Journeys",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/journeys",
      title,
      description,
    }),
  };
}

export default async function JourneysPage() {
  const t = await getTranslations("Journeys");

  return (
    <>
      <PageHero
        src={IMAGES.journeys.hero}
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
      />

      <section>
        <div className="wrap">
          <p className={`lead mute ${styles.lead}`}>
            {t("intro")}
          </p>

          <div className={styles.upcoming}>
            {ORDER.map((id, i) => (
              <FadeIn key={id}>
                <UpcomingCard id={id} index={i} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
