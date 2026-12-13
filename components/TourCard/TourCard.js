
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import TourArt from "@/components/TourArt/TourArt";
import { getLocalizedTour } from "@/data/tours/localized";
import {
  formatPrice,
  formatNumber,
  formatAltitude,
  formatRegion,
} from "@/data/tours/formatting";
import { IMAGES } from "@/data/images";
import styles from "./TourCard.module.css";

/** Small journey card used on the home page and "Other journeys". */
export default function TourCard({ id }) {
  const locale = useLocale();
  const tr = useTranslations("JourneyCommon");

  const t = getLocalizedTour(id, locale);

  const photo = IMAGES.tours[id]?.card;

  const altitude = formatAltitude(t.alt, locale);

  const showMax = /^[\d,]+\s*m$/i.test(
    String(t.alt).trim()
  );

  return (
    <Link
      className={styles.tour}
      href={`/journeys/${id}`}
    >
      <div className={styles.pic}>
        {photo ? (
          <Image
            src={photo}
            alt={t.name}
            fill
            sizes="(max-width: 620px) 100vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <TourArt id={id} />
        )}

        <span className={styles.region}>
          {formatRegion(t.region, locale)}
        </span>
      </div>

      <div className={styles.body}>
        <h3>{t.name}</h3>

        <div className={styles.meta}>
          <span>
            <b>{formatNumber(t.days, locale)}</b>{" "}
            {tr("labels.days")}
          </span>

          <span>
            <b>{formatNumber(t.km, locale)}</b>{" "}
            {tr("labels.km")}
          </span>

          <span>
            <b>{altitude}</b>
            {showMax ? ` ${tr("labels.max")}` : ""}
          </span>
        </div>

        <p>{t.blurb}</p>

        <div className={styles.foot}>
          <span>
            {tr("labels.departures", {
              count: t.dates.length,
              year: "2027",
            })}
          </span>

          <span className={styles.price}>
            {formatPrice(t.rider, locale)}
          </span>
        </div>
      </div>
    </Link>
  );
}
