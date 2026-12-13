
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import VideoThumb from "@/components/VideoThumb/VideoThumb";
import StatusTag from "@/components/StatusTag/StatusTag";
import { TOURS, LOWLAND_REGIONS } from "@/data/tours";
import { getLocalizedTour } from "@/data/tours/localized";
import {
  formatPrice,
  formatAltitude,
  formatRegion,
} from "@/data/tours/formatting";
import { IMAGES } from "@/data/images";
import styles from "./UpcomingCard.module.css";

const TONES = ["default", "warm", "green"];

/** Big journey block on /journeys. */
export default function UpcomingCard({
  id,
  index = 0,
}) {
  const locale = useLocale();
  const tr = useTranslations("JourneyCommon");

  const t = getLocalizedTour(id, locale);

  const img = IMAGES.tours[id] ?? {};

  const low = LOWLAND_REGIONS.includes(
    TOURS[id].region
  );

  const region = formatRegion(t.region, locale);

  return (
    <article className={styles.ucard}>
      <Link
        className={styles.hero}
        href={`/journeys/${id}`}
      >
        <MediaFrame
          aspect="4 / 3"
          tone={TONES[index % 3]}
          src={img.card}
          label={tr("media.heroStill", {
            region,
          })}
          ratio="4:3"
          alt={t.name}
        />
      </Link>

      <div className={styles.thumbs}>
        <VideoThumb
          src={img.thumbs?.[0]}
          video={img.video}
          label={tr("media.video")}
        />

        <MediaFrame
          aspect="4 / 3"
          label={tr("media.road")}
          src={img.thumbs?.[1]}
          sizes="150px"
        />

        <MediaFrame
          aspect="4 / 3"
          label={tr("media.stay")}
          src={img.thumbs?.[2]}
          sizes="150px"
        />
      </div>

      <div className={styles.body}>
        <span
          className={`${styles.chip} ${
            low ? styles.low : styles.him
          }`}
        >
          {region}
        </span>

        <div className={styles.since}>
          {tr("labels.duration", {
            count: t.days,
          })}

          {" · "}

          {tr("labels.fromTo", {
            start: t.start,
            end: t.end,
          })}

          {" · "}

          {formatAltitude(t.alt, locale, true)}
        </div>

        <h2>
          <Link href={`/journeys/${id}`}>
            {t.name}
          </Link>
        </h2>

        <p className={styles.blurb}>
          {t.blurb}
        </p>

        <div className={styles.grades}>
          {tr("labels.terrain")} {t.terrain}/5
          {" · "}
          {tr(`terrainGrades.${t.terrain}`)}

          &nbsp;·&nbsp;

          {tr("labels.rider")} {t.riderlvl}/5
          {" · "}
          {tr(`riderGrades.${t.riderlvl}`)}
        </div>

        <div className={styles.deps}>
          {t.dates.map(([d, s]) => (
            <div
              className={styles.dep}
              key={d}
            >
              <span className={styles.d}>
                {d}
              </span>

              <StatusTag status={s} />

              <span className={styles.p}>
                {t.rider == null ? (
                  tr("pricing.priceOnRequest")
                ) : (
                  <>
                    {formatPrice(t.rider, locale)}

                    <small>
                      {" "}
                      {tr("pricing.perRider")}
                    </small>

                    {t.pillion ? (
                      <>
                        {" · "}

                        {formatPrice(
                          t.pillion,
                          locale
                        )}

                        <small>
                          {" "}
                          {tr("pricing.pillion")}
                        </small>
                      </>
                    ) : null}
                  </>
                )}
              </span>

              <Link
                className={`btn ${
                  s === "full" ? "" : "solid"
                }`}
                href={`/contact?tour=${id}`}
              >
                {s === "full"
                  ? tr("buttons.nextDeparture")
                  : s === "request"
                    ? tr("buttons.ask")
                    : tr("buttons.enquire")}
              </Link>
            </div>
          ))}

          {t.single ? (
            <div className={styles.extra}>
              <span>
                {tr("pricing.singleSupplement")}
              </span>

              <span className={styles.p}>
                {formatPrice(t.single, locale)}

                <small>
                  {" "}
                  {tr("pricing.perPerson")}
                </small>
              </span>
            </div>
          ) : null}
        </div>

        <Link
          className="more"
          href={`/journeys/${id}`}
          style={{ marginTop: 14 }}
        >
          {tr("buttons.fullItinerary")} →
        </Link>
      </div>
    </article>
  );
}
