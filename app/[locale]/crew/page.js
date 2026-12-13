import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import Reveal from "@/components/Reveal/Reveal";

import { CREW } from "@/data/crew";
import { IMAGES } from "@/data/images";

import crewDE from "@/data/crew/de.json";
import crewNL from "@/data/crew/nl.json";

import styles from "./crew.module.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Crew",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/crew",
      title,
      description,
    }),
  };
}


// Crew translations
const CREW_TRANSLATIONS = {
  de: crewDE,
  nl: crewNL,
};

const TONES = ["default", "warm", "green", "stone"];

const pad = (n) => String(n).padStart(2, "0");

export default async function CrewPage() {
  const locale = await getLocale();

  const t = await getTranslations("Crew");
  const tHome = await getTranslations("Home");

  // Select crew translations for the active language
  const translations = CREW_TRANSLATIONS[locale] || {};

  // Preserve original crew names and order
  const localizedCrew = CREW.map((person) => ({
    ...person,
    ...(translations[person.name] || {}),
  }));

  const [lead, ...team] = localizedCrew;

  return (
    <>
      {/* Hero section */}
      <PageHero
        src={IMAGES.crew.hero}
        label={t("hero.label")}
        kicker={t("hero.kicker")}
        title={t("hero.title")}
      />

      <section>
        <div className="wrap">
          {/* Introduction */}
          <Reveal>
            <p className="lead" style={{ maxWidth: "62ch" }}>
              {t("intro")}
            </p>
          </Reveal>

          {/* Featured member */}
          {lead && (
            <div className={styles.featured}>
              <Reveal direction="left">
                <div className={styles.photo}>
                  <MediaFrame
                    aspect="4 / 5"
                    tone="default"
                    src={IMAGES.crew.portraits[0]}
                    label={t("portrait", {
                      name: lead.name.split(" ")[0],
                    })}
                    ratio="4:5"
                    alt={lead.name}
                    sizes="(max-width: 860px) 240px, 260px"
                    priority
                  />

                  <span className={styles.num}>
                    {pad(1)}
                  </span>
                </div>
              </Reveal>

              <Reveal direction="right" delay={150}>
                <div className="kicker">
                  {lead.role}
                </div>

                <h2 className={styles.leadName}>
                  {lead.name}
                </h2>

                <p className={styles.leadLine}>
                  {lead.line}
                </p>
              </Reveal>
            </div>
          )}

          {/* Rest of the crew */}
          <Reveal>
            <div className={styles.head}>
              <h2>{t("team.title")}</h2>

              <span className={styles.count}>
                {t("team.count", {
                  count: localizedCrew.length,
                })}
              </span>
            </div>
          </Reveal>

          <div className={styles.crew}>
            {team.map((p, i) => (
              <Reveal
                key={p.name}
                delay={(i % 4) * 100}
              >
                <article className={styles.card}>
                  <div className={styles.photo}>
                    <MediaFrame
                      aspect="4 / 5"
                      tone={TONES[(i + 1) % 4]}
                      src={IMAGES.crew.portraits[i + 1]}
                      label={t("portrait", {
                        name: p.name.split(" ")[0],
                      })}
                      ratio="4:5"
                      alt={p.name}
                      sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
                    />

                    <span className={styles.num}>
                      {pad(i + 2)}
                    </span>
                  </div>

                  <h3>{p.name}</h3>

                  <p className={styles.role}>
                    {p.role}
                  </p>

                  <p className={styles.line}>
                    {p.line}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Closing call to action */}
          <Reveal>
            <div className={styles.cta}>
              <div>
                <h2>{t("cta.title")}</h2>

                <p>{t("cta.description")}</p>
              </div>

              <div className="actions">
                <Link
                  className="btn solid"
                  href="/journeys"
                >
                  {tHome("hero.button")}
                </Link>

                <Link
                  className="btn"
                  href="/contact"
                >
                  {t("cta.contact")}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
