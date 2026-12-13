import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import StatusTag from "@/components/StatusTag/StatusTag";
import TourCard from "@/components/TourCard/TourCard";
import FadeIn from "@/components/FadeIn/FadeIn";

import { ORDER } from "@/data/tours";
import { IMAGES } from "@/data/images";
import { getLocalizedTour } from "@/data/tours/localized";

import {
  formatPrice,
  formatNumber,
  formatAltitude,
  formatRegion,
  formatMissing,
} from "@/data/tours/formatting";

import styles from "./tour.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return ORDER.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;

  const t = getLocalizedTour(slug, locale);

  if (!t) return {};

  const title = t.name;
  const description = t.blurb;

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: `/journeys/${slug}`,
      title,
      description,
    }),
  };
}

function Grade({ kind, n, tr }) {
  const gradeKey =
    kind === "t" ? "terrainGrades" : "riderGrades";

  const noteKey =
    kind === "t" ? "terrainNotes" : "riderNotes";

  return (
    <div>
      <div className={styles.gh}>
        <small>
          {kind === "t"
            ? tr("labels.terrain")
            : tr("labels.riderExperience")}
        </small>

        <b>
          {n}/5 · {tr(`${gradeKey}.${n}`)}
        </b>
      </div>

      <div className={styles.bars}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={i <= n ? styles.on : ""}
          />
        ))}
      </div>

      <div className={styles.gl}>
        <span>
          1 · {tr(`${gradeKey}.1`)}
        </span>

        <span>
          5 · {tr(`${gradeKey}.5`)}
        </span>
      </div>

      <p className={`mute ${styles.gnote}`}>
        {tr(`${noteKey}.${n}`)}
      </p>
    </div>
  );
}

export default async function TourPage({ params }) {
  const { locale, slug: id } = await params;

  const t = getLocalizedTour(id, locale);

  if (!t) notFound();

  const tr = await getTranslations({
    locale,
    namespace: "JourneyCommon",
  });

  const td = await getTranslations({
    locale,
    namespace: "JourneyDetail",
  });

  const img = IMAGES.tours[id] ?? {};

  const pad = (i) => String(i + 1).padStart(2, "0");

  const region = formatRegion(t.region, locale);

  const duration = tr("labels.duration", {
    count: t.days,
  });

  const fromTo = tr("labels.fromTo", {
    start: t.start,
    end: t.end,
  });

  const stageCount = t.stages.length;

  const stageNumber =
    stageCount >= 1 && stageCount <= 8
      ? tr(`stageWords.${stageCount}`)
      : formatNumber(stageCount, locale);

  return (
    <>
      <PageHero
        src={img.heroVideo ?? img.hero}
        label={td("hero.label", {
          region,
        })}
        kicker={`// ${region} · ${t.country}`}
        title={t.name}
        titleMax="14ch"
        lead={t.blurb}
        height="min(70vh, 620px)"
      >
        <a className="btn ochre" href="#deps">
          {td("hero.book")}
        </a>

        <Link
          className="btn ghost"
          href={`/contact?tour=${id}`}
        >
          {td("hero.ask")}
        </Link>
      </PageHero>

      <section className={styles.top}>
        <div className="wrap">

          {/* At a glance */}

          <div className={styles.glance}>
            <div>
              <small>
                {td("glance.duration")}
              </small>
              <b>{duration}</b>
            </div>

            <div>
              <small>
                {td("glance.ridingRest")}
              </small>

              <b>
                {formatMissing(
                  t.ride,
                  locale,
                  true
                )}
                {" / "}
                {formatMissing(
                  t.rest,
                  locale,
                  true
                )}
              </b>
            </div>

            <div>
              <small>
                {td("glance.startEnd")}
              </small>

              <b>
                {t.start} / {t.end}
              </b>
            </div>

            <div>
              <small>
                {td("glance.distance")}
              </small>

              <b>
                {t.km == null
                  ? formatMissing(
                      null,
                      locale,
                      true
                    )
                  : formatNumber(t.km, locale)}
                {" km"}
              </b>
            </div>

            <div>
              <small>
                {td("glance.highestAltitude")}
              </small>

              <b>
                {formatAltitude(t.alt, locale)}
                {t.pass ? ` — ${t.pass}` : ""}
              </b>
            </div>

            <div>
              <small>
                {td("glance.motorcycle")}
              </small>

              <b>
                <Link
                  href="/fleet"
                  style={{ color: "inherit" }}
                >
                  {t.bike}
                </Link>
              </b>
            </div>

            <div>
              <small>
                {td("glance.supportVehicle")}
              </small>

              <b>{t.support}</b>
            </div>

            <div>
              <small>
                {td("glance.terrain")}
              </small>

              <b>
                {t.terrain}/5 ·{" "}
                {tr(`terrainGrades.${t.terrain}`)}
              </b>
            </div>

            <div>
              <small>
                {td("glance.riderExperience")}
              </small>

              <b>
                {t.riderlvl}/5 ·{" "}
                {tr(`riderGrades.${t.riderlvl}`)}
              </b>
            </div>

            <div>
              <small>
                {td("glance.groupSize")}
              </small>

              <b>
                {td("glance.groupSizeValue")}
              </b>
            </div>
          </div>

          {/* Why ride here */}

          <FadeIn className={styles.why}>
            <div>
              <div className="kicker">
                {td("why.kicker")}
              </div>

              <h2>
                {td("why.title", {
                  region,
                })}
              </h2>
            </div>

            <div className={styles.whyCopy}>
              {t.why.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </FadeIn>

          {/* Route */}

          <div
            className={styles.route}
            id="route"
          >
            <MediaFrame
              tone="sky"
              src={img.map}
              className={styles.map}
              label={td("route.mapLabel", {
                count: stageCount,
              })}
              alt={td("route.mapAlt", {
                name: t.name,
              })}
            />

            <div>
              <div className="kicker">
                {td("route.kicker")}
              </div>

              <h2>
                {td("route.title", {
                  start: t.start,
                  end:
                    t.end === t.start
                      ? t.pass || region
                      : t.end,
                })}
              </h2>

              {t.route.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <ol className={styles.hlgrid}>
                {t.hl.map((h, i) => (
                  <li key={i}>
                    <span>{pad(i)}</span>
                    {h}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Stages */}

          <div className={styles.stages}>
            <div className="sectionHead">
              <div>
                <div className="kicker">
                  {td("stages.kicker")}
                </div>

                <h2>
                  {td("stages.title", {
                    number: stageNumber,
                  })}
                </h2>
              </div>
            </div>

            {t.stages.map((s, i) => (
              <FadeIn key={i}>
                <article
                  className={`${styles.stage} ${
                    i % 2 ? styles.flip : ""
                  }`}
                >
                  <MediaFrame
                    aspect="3 / 2"
                    src={img.stages?.[i]}
                    label={td("stages.imageLabel", {
                      number: i + 1,
                      description: s[2],
                    })}
                    ratio="3:2"
                    alt={s[2]}
                  />

                  <div>
                    <div className="kicker">
                      {td("stages.stage", {
                        number: pad(i),
                      })}
                    </div>

                    <h3>{s[0]}</h3>

                    <p>{s[1]}</p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          {/* Vinod */}

          <div className={styles.vinod}>
            <div className="kicker">
              {td("vinod.kicker")}
            </div>

            <blockquote>
              {t.vinod
                ? `“${t.vinod}”`
                : td("vinod.placeholder")}
            </blockquote>

            <div className={styles.who}>
              {td("vinod.author")}
            </div>
          </div>

          {/* Is it for you */}

          <div className={styles.fit}>
            <div>
              <div className="kicker">
                {td("fit.kicker")}
              </div>

              <h2>{t.fith}</h2>

              {t.fit.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <Link className="more" href="/faq">
                {td("fit.beforeRide")} →
              </Link>
            </div>

            <div className={styles.grades}>
              <Grade
                kind="t"
                n={t.terrain}
                tr={tr}
              />

              <Grade
                kind="r"
                n={t.riderlvl}
                tr={tr}
              />
            </div>
          </div>

          {/* Departures */}

          <div
            className={styles.deps}
            id="deps"
          >
            <div
              className="sectionHead"
              style={{ marginBottom: 28 }}
            >
              <div>
                <div className="kicker">
                  {td("departures.kicker")}
                </div>

                <h2>
                  {td("departures.title")}
                </h2>
              </div>

              <p
                className={`mute ${styles.depsNote}`}
              >
                {td("departures.description")}
              </p>
            </div>

            <div className={styles.table}>
              {t.dates.map(([d, s]) => (
                <div
                  className={styles.drow}
                  key={d}
                >
                  <div>
                    <b>{d}</b>

                    <small>
                      {duration} · {fromTo}
                    </small>
                  </div>

                  <div>
                    <StatusTag status={s} />
                  </div>

                  <div>
                    <b>
                      {formatPrice(
                        t.rider,
                        locale
                      )}
                    </b>

                    <small>
                      {tr("pricing.perRider")}

                      {t.pillion
                        ? ` · ${formatPrice(
                            t.pillion,
                            locale
                          )} ${tr("pricing.pillion")}`
                        : ""}
                    </small>
                  </div>

                  <Link
                    className="btn"
                    href={`/contact?tour=${id}`}
                  >
                    {s === "full"
                      ? tr("buttons.nextDeparture")
                      : tr("buttons.enquire")}
                  </Link>
                </div>
              ))}

              <div className={styles.drow}>
                <div>
                  <b>
                    {td("departures.privateTitle")}
                  </b>

                  <small>
                    {td(
                      "departures.privateDescription"
                    )}
                  </small>
                </div>

                <div>
                  <StatusTag status="request" />
                </div>

                <div>
                  <b>
                    {tr("pricing.quoted")}
                  </b>

                  <small>
                    {tr("pricing.perGroup")}
                  </small>
                </div>

                <Link
                  className="btn"
                  href="/custom-tours"
                >
                  {tr("buttons.customTours")}
                </Link>
              </div>
            </div>

            <div className={styles.depsCta}>
              <Link
                className="btn ochre"
                href={`/contact?tour=${id}`}
              >
                {td("hero.book")}
              </Link>

              <Link
                className="more strong"
                href={`/contact?tour=${id}`}
              >
                {td("hero.ask")} →
              </Link>
            </div>
          </div>

          {/* Day by day */}

          {t.itin.length > 0 && (
            <>
              <h2
                id="itin"
                style={{ marginTop: 64 }}
              >
                {td("itinerary.title")}
              </h2>

              <ol className={styles.days}>
                {t.itin.map((d, i) => (
                  <li
                    className={styles.day}
                    key={i}
                  >
                    <div className={styles.n}>
                      {i + 1}

                      <small>
                        {td("itinerary.day")}
                      </small>
                    </div>

                    <div>
                      <h4>{d[0]}</h4>

                      {d[1] && (
                        <div className={styles.km}>
                          {d[1]}
                        </div>
                      )}

                      <p>{d[2]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}

          {/* Included */}

          <h2
            id="inc"
            style={{ marginTop: 64 }}
          >
            {td("included.title")}
          </h2>

          <ul className={styles.inc}>
            {t.inc.map((h, i) => (
              <li key={i}>{h}</li>
            ))}

            <li>
              {td.rich("included.passport", {
                passport: (chunks) => (
                  <Link href="/past-journeys#passport">
                    {chunks}
                  </Link>
                ),
              })}
            </li>
          </ul>

          <p
            className={`mute ${styles.notInc}`}
          >
            {td.rich("included.notIncluded", {
              faq: (chunks) => (
                <Link href="/faq">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
      </section>

      {/* Other journeys */}

      <section className={styles.others}>
        <div className="wrap">
          <h2>{td("others.title")}</h2>

          <div className={styles.cards}>
            {ORDER.filter((x) => x !== id)
              .slice(0, 3)
              .map((x) => (
                <TourCard key={x} id={x} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
