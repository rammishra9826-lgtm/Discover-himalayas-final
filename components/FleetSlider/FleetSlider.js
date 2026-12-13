
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./FleetSlider.module.css";

/**
 * Photo slider with left / right buttons, dots,
 * touch swipe and arrow-key support.
 * slides: [{ src, label }]
 * aspect: CSS aspect-ratio on desktop.
 */

export default function FleetSlider({
  slides = [],
  aspect = "21 / 9",
  sizes = "(max-width: 1228px) calc(100vw - 48px), 1180px",
}) {
  // Translation hooks
  const t = useTranslations("FleetSlider");
  const tGallery = useTranslations("Gallery");

  const trackRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const count = slides.length;

  const reduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Navigate to a slide with circular navigation
  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;

      if (!track || count === 0) return;

      const next = (i + count) % count;

      track.scrollTo({
        left: next * track.clientWidth,
        behavior: reduced() ? "auto" : "smooth",
      });
    },
    [count]
  );

  // Keep navigation dots synchronized while scrolling
  const onScroll = (e) => {
    const track = e.currentTarget;

    const i = Math.max(
      0,
      Math.min(
        count - 1,
        Math.round(track.scrollLeft / track.clientWidth)
      )
    );

    if (i !== activeRef.current) {
      activeRef.current = i;
      setActive(i);
    }
  };

  // Stay on the same photo when the window is resized
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;

      if (track) {
        track.scrollTo({
          left: activeRef.current * track.clientWidth,
          behavior: "auto",
        });
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Keyboard navigation
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(activeRef.current - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(activeRef.current + 1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className={styles.wrap}
      style={{ "--a": aspect }}
      role="region"
      aria-roledescription={t("carousel")}
      aria-label={t("title")}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      {/* Image slider */}
      <div
        ref={trackRef}
        className={styles.track}
        onScroll={onScroll}
      >
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={styles.slide}
            role="group"
            aria-roledescription={t("slide")}
            aria-label={t("position", {
              number: i + 1,
              total: count,
            })}
          >
            <Image
              src={s.src}
              alt={s.label ?? ""}
              fill
              sizes={sizes}
              priority={i === 0}
              loading={i === 0 ? undefined : "eager"}
              className={styles.img}
            />
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          {/* Previous photo button */}
          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={() => goTo(active - 1)}
            aria-label={tGallery("previous")}
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          {/* Next photo button */}
          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={() => goTo(active + 1)}
            aria-label={tGallery("next")}
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Navigation dots */}
          <div
            className={styles.dots}
            role="tablist"
            aria-label={t("choosePhoto")}
          >
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={tGallery("showPhoto", {
                  number: i + 1,
                })}
                className={`${styles.dot} ${
                  i === active ? styles.dotOn : ""
                }`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
