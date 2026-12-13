
"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import PastLightbox from "./PastLightbox";
import { getLocalizedTour } from "@/data/tours/localized";
import { getLocalizedPastItem } from "@/data/past/localized";
import { IMAGES } from "@/data/images";
import styles from "./PastCard.module.css";

/** Extract the video ID from a YouTube URL. */
function getYouTubeId(url) {
  if (typeof url !== "string" || !url) return null;

  const m = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  );

  return m ? m[1] : null;
}

/** One past departure on /past-journeys. */
export default function PastCard({ item: originalItem, index }) {
  const locale = useLocale();
  const tr = useTranslations("PastCard");

  const item =
    getLocalizedPastItem(index, locale) ?? originalItem;

  const tour =
    getLocalizedTour(item.tour, locale) ?? {};

  const t = {
    ...tour,
    ...(item.title && { name: item.title }),
  };

  const name = t.name ?? item.tour;

  const videoId = getYouTubeId(item.video);

  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  // Safely get photos for this departure.
  const photoData = IMAGES?.past?.photos?.[index];

  const photos = (
    Array.isArray(photoData) ? photoData : []
  ).filter(
    (photo) =>
      typeof photo === "string" &&
      photo.trim() !== ""
  );

  const hasPhotos = photos.length > 0;
  const extra = Math.max(0, photos.length - 4);

  const openPanel = () => {
    setClosing(false);
    setOpen(true);
  };

  const closePanel = () => {
    setClosing(true);
  };

  // Escape key + page scroll lock while video panel is open.
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        setClosing(true);
      }
    };

    document.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Remove panel after slide-out animation finishes.
  const onPanelAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return;

    if (closing) {
      setOpen(false);
      setClosing(false);
    }
  };

  // Safely get the group image.
  const groupData = IMAGES?.past?.groups?.[index];

  const mainSrc =
    photos[0] ??
    (typeof groupData === "string" ? groupData : "");

  const placeholderLabels = [
    "",
    tr("media.road"),
    tr("media.camp"),
    tr("media.pass"),
  ];

  const mainFrame = (
    <MediaFrame
      aspect="16 / 10"
      tone={index % 2 ? "warm" : "default"}
      label={tr("media.groupPhoto")}
      src={mainSrc}
      alt={`${name}, ${item.when}`}
    />
  );

  return (
    <article className={styles.pcard}>
      {/* Main photo */}
      {hasPhotos ? (
        <button
          type="button"
          className={styles.photoBtn}
          onClick={() => setLightbox(0)}
          aria-label={tr("accessibility.openPhotos", {
            name,
            date: item.when,
          })}
        >
          {mainFrame}
        </button>
      ) : (
        <div className={styles.main}>
          {mainFrame}
        </div>
      )}

      {/* Title and departure information */}
      <div className={styles.meta}>
        <div className={styles.when}>
          {item.when}
        </div>

        <h3>
          <Link href={`/journeys/${item.tour}`}>
            {name}
          </Link>
        </h3>

        <div className={styles.who}>
          {item.riders}
        </div>
      </div>

      {/* Video and photo thumbnails */}
      <div className={styles.strip}>
        {videoId ? (
          <button
            type="button"
            className={styles.thumb}
            onClick={openPanel}
            aria-label={tr("accessibility.playVideo", {
              name,
              date: item.when,
            })}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className={styles.thumbImg}
            />

            <span className={styles.thumbLabel}>
              {tr("media.video")}
            </span>
          </button>
        ) : (
          <MediaFrame
            aspect="1 / 1"
            video
            label={tr("media.video")}
          />
        )}

        {hasPhotos ? (
          [1, 2, 3].map((n) =>
            photos[n] ? (
              <button
                key={n}
                type="button"
                className={styles.photoThumb}
                onClick={() => setLightbox(n)}
                aria-label={
                  n === 3 && extra > 0
                    ? tr("accessibility.openAllPhotos", {
                        count: photos.length,
                      })
                    : tr("accessibility.openPhoto", {
                        number: n + 1,
                      })
                }
              >
                <MediaFrame
                  fill
                  src={photos[n]}
                  alt={tr("accessibility.photoAlt", {
                    name,
                    number: n + 1,
                  })}
                  sizes="(max-width: 860px) 25vw, 12vw"
                />

                {n === 3 && extra > 0 && (
                  <span className={styles.more}>
                    +{extra}
                  </span>
                )}
              </button>
            ) : (
              <MediaFrame
                key={n}
                aspect="1 / 1"
                label={placeholderLabels[n]}
              />
            )
          )
        ) : (
          <>
            <MediaFrame
              aspect="1 / 1"
              label={tr("media.road")}
            />

            <MediaFrame
              aspect="1 / 1"
              label={tr("media.camp")}
            />

            <MediaFrame
              aspect="1 / 1"
              label={tr("media.pass")}
            />
          </>
        )}
      </div>

      <p className={styles.note}>
        {item.note}
      </p>

      {/* Photo lightbox */}
      {lightbox !== null && hasPhotos && (
        <PastLightbox
          photos={photos}
          startIndex={lightbox}
          title={`${name} · ${item.when}`}
          onClose={() => setLightbox(null)}
        />
      )}

      {/* Video panel */}
      {open && videoId && (
        <div
          className={`${styles.overlay} ${
            closing ? styles.overlayOut : ""
          }`}
          onClick={closePanel}
        >
          <aside
            className={`${styles.panel} ${
              closing ? styles.panelOut : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={tr("accessibility.videoDialog", {
              name,
            })}
            onClick={(e) => e.stopPropagation()}
            onAnimationEnd={onPanelAnimationEnd}
          >
            <button
              type="button"
              className={styles.close}
              onClick={closePanel}
              aria-label={tr("accessibility.closeVideo")}
            >
              ✕
            </button>

            <div className={styles.player}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                title={`${name}, ${item.when}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>

            <div className={styles.panelInfo}>
              <div className={styles.when}>
                {item.when}
              </div>

              <h3 className={styles.panelTitle}>
                {name}
              </h3>

              <div className={styles.who}>
                {item.riders}
              </div>

              <p className={styles.panelNote}>
                {item.note}
              </p>

              <a
                className={styles.ytLink}
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {tr("links.watchYouTube")} ↗
              </a>

              <Link
                href={`/journeys/${item.tour}`}
                className={styles.tourLink}
              >
                {tr("links.viewJourney")} →
              </Link>
            </div>
          </aside>
        </div>
      )}
    </article>
  );
}
