import { getPageSeo } from "@/data/seo";
import { getLocale, getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import Band from "@/components/Band/Band";

import { BIKES } from "@/data/fleet";
import { IMAGES } from "@/data/images";

import fleetDE from "@/data/fleet/de.json";
import fleetNL from "@/data/fleet/nl.json";

import styles from "./fleet.module.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Fleet",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/fleet",
      title,
      description,
    }),
  };
}

// Motorcycle translations
const FLEET_TRANSLATIONS = {
  de: fleetDE,
  nl: fleetNL,
};

export default async function FleetPage() {
  const locale = await getLocale();
  const t = await getTranslations("Fleet");

  // Select motorcycle translations
  const translations = FLEET_TRANSLATIONS[locale] || {};

  // Preserve original motorcycle names, images and order
  const localizedBikes = BIKES.map((bike) => ({
    ...bike,
    ...(translations[bike.name] || {}),
  }));

  return (
    <>
      {/* Hero section */}
      <PageHero
        src={IMAGES.fleet.hero}
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
        aspect="16 / 9"
      />

      {/* Motorcycle history and fleet */}
      <section>
        <div className="wrap">
          <div style={{ marginTop: 8 }}>
            <Band
              image={{
                src: IMAGES.fleet.archive,
                label: t("history.imageLabel"),
                ratio: "4:5",
                tone: "stone",
              }}
            >
              <h2>{t("history.title")}</h2>

              <p>{t("history.paragraph1")}</p>

              <p className="mute">
                {t("history.paragraph2")}
              </p>
            </Band>
          </div>

          {/* Motorcycle cards */}
          <div className={styles.bikes}>
            {localizedBikes.map((b) => (
              <div key={b.name}>
                <MediaFrame
                  aspect="3 / 2"
                  tone={b.tone}
                  src={b.src}
                  label={b.label}
                  ratio="3:2"
                  alt={b.name}
                  sizes="(max-width: 860px) 100vw, 33vw"
                />

                <h3>{b.name}</h3>

                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support vehicles */}
      <section className={styles.tight}>
        <div className="wrap">
          <Band
            flip
            image={{
              src: IMAGES.fleet.support,
              label: t("support.imageLabel"),
              ratio: "4:5",
            }}
          >
            <h2>{t("support.title")}</h2>

            <p>{t("support.description")}</p>
          </Band>
        </div>
      </section>
    </>
  );
}
