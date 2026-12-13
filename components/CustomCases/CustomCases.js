
"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import Image from "next/image";
import MediaFrame from "@/components/MediaFrame/MediaFrame";
import styles from "./CustomCases.module.css";

/* ---------- easing ----------
   slow start, fast middle, long soft landing,
   about 1.1 seconds */

function bezier(x1, y1, x2, y2) {
  return (t) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    let lo = 0,
      hi = 1,
      m = 0;

    for (let i = 0; i < 24; i++) {
      m = (lo + hi) / 2;

      const x =
        3 * (1 - m) * (1 - m) * m * x1 +
        3 * (1 - m) * m * m * x2 +
        m * m * m;

      if (x < t) lo = m;
      else hi = m;
    }

    const s = (lo + hi) / 2;

    return (
      3 * (1 - s) * (1 - s) * s * y1 +
      3 * (1 - s) * s * s * y2 +
      s * s * s
    );
  };
}

const EASE = bezier(0.45, 0, 0.1, 1);
const RELEASE = bezier(0.2, 0.7, 0.15, 1);

const clamp = (v, a, b) =>
  Math.max(a, Math.min(b, v));

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Custom tours cards + fullscreen "drag to explore"
 * photo carousel.
 *
 * One animated number (pos) drives every slide:
 * position, size, tilt, parallax, fade and title.
 *
 * Styles are written directly to the DOM through
 * requestAnimationFrame.
 *
 * cases: [{ title, line, tone, photos: [src, ...] }]
 */

export default function CustomCases({ cases }) {
  // Translation hooks
  const t = useTranslations("CustomCases");
  const tGallery = useTranslations("Gallery");

  const [openCase, setOpenCase] = useState(null);
  const [closing, setClosing] = useState(false);
  const [active, setActive] = useState(0);
  const [hint, setHint] = useState(true);

  const stageRef = useRef(null);
  const waveRef = useRef(null);
  const slideEls = useRef([]);
  const parEls = useRef([]);
  const labEls = useRef([]);
  const lastCard = useRef(null);
  const closingRef = useRef(false);
  const wheelLock = useRef(false);

  const posRef = useRef(0);
  const targetRef = useRef(0);
  const velRef = useRef(0);
  const anim = useRef(null);
  const rafRef = useRef(0);
  const lastT = useRef(0);

  const metrics = useRef({
    W: 0,
    H: 0,
    sw: 0,
    sh: 0,
    cx: 0,
    spacing: 1,
  });

  const drag = useRef({
    active: false,
    moved: false,
    x: 0,
    pos0: 0,
    idx0: 0,
    hist: [],
  });

  const isOpen = openCase !== null;
  const current = isOpen ? cases[openCase] : null;
  const slides = current ? current.photos : [];
  const count = slides.length;

  /* ---------- Draw every slide ---------- */

  const render = useCallback(() => {
    const { sw, spacing } = metrics.current;
    const pos = posRef.current;

    const skew = clamp(
      velRef.current * 2.2,
      -9,
      9
    );

    slideEls.current.forEach((el, i) => {
      if (!el) return;

      const d = i - pos;
      const ad = Math.abs(d);
      const near = Math.min(ad, 1);
      const scale = 1 - 0.14 * near;

      const opacity =
        ad <= 1
          ? 1 - 0.2 * ad
          : Math.max(0, 0.8 - (ad - 1) * 1.1);

      el.style.transform =
        `translate3d(${d * spacing}px,0,0) ` +
        `scale(${scale}) skewX(${skew}deg)`;

      el.style.opacity = String(opacity);

      el.style.zIndex = String(
        100 - Math.round(ad * 10)
      );

      el.style.pointerEvents =
        ad > 1.4 ? "none" : "auto";

      const par = parEls.current[i];

      if (par) {
        par.style.transform =
          `translate3d(${-d * sw * 0.1}px,0,0) scale(1.24)`;
      }

      const lab = labEls.current[i];

      if (lab) {
        lab.style.opacity = String(
          clamp(1 - ad * 2.6, 0, 1)
        );

        lab.style.transform =
          `translate3d(${-d * sw * 0.24}px,0,0)`;
      }
    });
  }, []);

  /* ---------- Size everything to the stage ---------- */

  const layout = useCallback(() => {
    const st = stageRef.current;

    if (!st) return;

    const W = st.clientWidth;
    const H = st.clientHeight;
    const mobile = W < 760;

    let sw, sh;

    if (mobile) {
      sw = W * 0.72;
      sh = sw * 1.22;

      const maxH = H * 0.68;

      if (sh > maxH) {
        sh = maxH;
        sw = sh / 1.22;
      }
    } else {
      sw = Math.min(
        W * 0.46,
        (H * 0.62) / 0.75
      );

      sh = sw * 0.75;
    }

    const baseline =
      H * (mobile ? 0.84 : 0.82);

    const cx =
      W * (mobile ? 0.5 : 0.54);

    metrics.current = {
      W,
      H,
      sw,
      sh,
      cx,
      spacing: sw * (mobile ? 1.02 : 1.25),
    };

    slideEls.current.forEach((el) => {
      if (!el) return;

      el.style.width = `${sw}px`;
      el.style.height = `${sh}px`;
      el.style.left = `${cx - sw / 2}px`;
      el.style.top = `${baseline - sh}px`;
    });

    if (waveRef.current) {
      waveRef.current.style.top =
        `${baseline - sh * 0.2 - 18}px`;
    }

    render();
  }, [render]);

  /* ---------- Animation loop ---------- */

  const tick = useCallback(
    (now) => {
      const prev = posRef.current;
      const a = anim.current;

      if (a) {
        const t = clamp(
          (now - a.start) / a.dur,
          0,
          1
        );

        posRef.current =
          a.from + (a.to - a.from) * a.ease(t);

        if (t >= 1) anim.current = null;
      }

      const dt =
        Math.max(1, now - lastT.current) / 1000;

      lastT.current = now;

      const v =
        (posRef.current - prev) / dt;

      velRef.current +=
        (v - velRef.current) * 0.35;

      render();

      if (
        anim.current ||
        drag.current.active ||
        Math.abs(velRef.current) > 0.01
      ) {
        rafRef.current =
          requestAnimationFrame(tick);
      } else {
        velRef.current = 0;
        render();
        rafRef.current = 0;
      }
    },
    [render]
  );

  const kick = useCallback(() => {
    if (rafRef.current) return;

    lastT.current = performance.now();

    rafRef.current =
      requestAnimationFrame(tick);
  }, [tick]);

  const startAnim = useCallback(
    (to, opts = {}) => {
      if (reduced()) {
        posRef.current = to;
        anim.current = null;
        render();
        return;
      }

      anim.current = {
        from: posRef.current,
        to,
        start: performance.now(),
        dur: opts.dur ?? 1100,
        ease: opts.ease ?? EASE,
      };

      kick();
    },
    [kick, render]
  );

  const goTo = useCallback(
    (i) => {
      if (count === 0) return;

      const t = clamp(i, 0, count - 1);

      if (t === targetRef.current) return;

      targetRef.current = t;
      setActive(t);
      setHint(false);

      startAnim(t, {
        dur:
          Math.abs(t - posRef.current) > 1.5
            ? 1400
            : 1100,
      });
    },
    [count, startAnim]
  );

  /* ---------- Open / close ---------- */

  const openAt = (caseIndex, el) => {
    lastCard.current = el;
    closingRef.current = false;

    setActive(0);
    setHint(true);
    setClosing(false);
    setOpenCase(caseIndex);
  };

  const close = useCallback(() => {
    if (closingRef.current) return;

    closingRef.current = true;
    setClosing(true);

    setTimeout(() => {
      setOpenCase(null);
      setClosing(false);
      closingRef.current = false;
      lastCard.current?.focus();
    }, 220);
  }, []);

  /* ---------- Gallery opening ---------- */

  useLayoutEffect(() => {
    if (!isOpen) return;

    targetRef.current = 0;
    velRef.current = 0;
    anim.current = null;

    posRef.current = reduced() ? 0 : -0.9;

    layout();

    startAnim(0, { dur: 1300 });

    const ro = new ResizeObserver(layout);

    if (stageRef.current) {
      ro.observe(stageRef.current);
    }

    return () => {
      ro.disconnect();

      cancelAnimationFrame(rafRef.current);

      rafRef.current = 0;
      anim.current = null;
    };
  }, [isOpen, openCase, layout, startAnim]);

  /* ---------- Lock page scroll ---------- */

  useEffect(() => {
    if (!isOpen) return;

    const prev =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  /* ---------- Keyboard navigation ---------- */

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowRight") {
        goTo(targetRef.current + 1);
      } else if (e.key === "ArrowLeft") {
        goTo(targetRef.current - 1);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, goTo]);

  /* ---------- Drag / swipe ---------- */

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;

    anim.current = null;

    drag.current = {
      active: true,
      moved: false,
      x: e.clientX,
      pos0: posRef.current,
      idx0: targetRef.current,
      hist: [
        {
          x: e.clientX,
          t: performance.now(),
        },
      ],
    };
  };

  const onPointerMove = (e) => {
    const d = drag.current;

    if (!d.active) return;

    const dx = e.clientX - d.x;

    if (!d.moved) {
      if (Math.abs(dx) < 5) return;

      d.moved = true;
      setHint(false);

      stageRef.current?.setPointerCapture?.(
        e.pointerId
      );
    }

    const raw =
      d.pos0 - dx / metrics.current.spacing;

    const last = count - 1;

    // Rubber band past the first and last photos
    posRef.current =
      raw < 0
        ? raw * 0.35
        : raw > last
          ? last + (raw - last) * 0.35
          : raw;

    const now = performance.now();

    d.hist.push({
      x: e.clientX,
      t: now,
    });

    while (
      d.hist.length > 2 &&
      now - d.hist[0].t > 120
    ) {
      d.hist.shift();
    }

    kick();
  };

  const endDrag = (e) => {
    const d = drag.current;

    if (!d.active) return;

    d.active = false;

    if (!d.moved) {
      const slide =
        e.target.closest?.("[data-i]");

      if (slide) {
        goTo(Number(slide.dataset.i));
      } else if (!e.target.closest?.("button")) {
        close();
      }

      return;
    }

    const first = d.hist[0];
    const lastH = d.hist[d.hist.length - 1];

    const vx =
      (lastH.x - first.x) /
      Math.max(1, lastH.t - first.t);

    const projected =
      posRef.current -
      (vx * 160) / metrics.current.spacing;

    const t = clamp(
      Math.round(projected),
      Math.max(0, d.idx0 - 1),
      Math.min(count - 1, d.idx0 + 1)
    );

    targetRef.current = t;
    setActive(t);

    startAnim(t, {
      dur: 900,
      ease: RELEASE,
    });
  };

  /* ---------- Mouse wheel / trackpad ---------- */

  const onWheel = (e) => {
    if (wheelLock.current) return;

    const dx =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.deltaY;

    if (Math.abs(dx) < 24) return;

    wheelLock.current = true;

    goTo(
      targetRef.current + (dx > 0 ? 1 : -1)
    );

    setTimeout(() => {
      wheelLock.current = false;
    }, 650);
  };

  return (
    <>
      {/* Custom tour cards */}
      <div className={styles.cases}>
        {cases.map((c, i) => {
          const has = c.photos.length > 0;

          return (
            <button
              key={c.title}
              type="button"
              className={`${styles.case} ${
                has ? "" : styles.noPhotos
              }`}
              disabled={!has}
              aria-label={
                has
                  ? t("openPhotos", {
                      title: c.title,
                    })
                  : c.title
              }
              onClick={(e) =>
                openAt(i, e.currentTarget)
              }
            >
              <div className={styles.picWrap}>
                <MediaFrame
                  aspect="4 / 3"
                  tone={c.tone}
                  src={c.photos[0] ?? null}
                  label={t("groupPhoto")}
                  className={styles.pic}
                  sizes="(max-width: 860px) 100vw, 33vw"
                />

                {has && (
                  <span className={styles.badge}>
                    {t("photoCount", {
                      count: c.photos.length,
                    })}
                  </span>
                )}
              </div>

              <h3>{c.title}</h3>

              <p>{c.line}</p>
            </button>
          );
        })}
      </div>

      {/* Fullscreen photo gallery */}
      {isOpen &&
        createPortal(
          <div
            className={`${styles.overlay} ${
              closing ? styles.closing : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            {/* Gallery counter and close button */}
            <div className={styles.top}>
              <span aria-live="polite">
                {String(active + 1).padStart(2, "0")}
                {" / "}
                {String(count).padStart(2, "0")}
              </span>

              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label={tGallery("close")}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Animated photo stage */}
            <div
              ref={stageRef}
              className={styles.stage}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onWheel={onWheel}
            >
              {slides.map((src, i) => (
                <div
                  key={src}
                  ref={(el) => {
                    slideEls.current[i] = el;
                  }}
                  className={styles.slide}
                  data-i={i}
                  aria-hidden={i !== active}
                >
                  <div className={styles.frame}>
                    <div
                      ref={(el) => {
                        parEls.current[i] = el;
                      }}
                      className={styles.parallax}
                    >
                      <Image
                        src={src}
                        alt={t("photoAlt", {
                          title: current.title,
                          number: i + 1,
                        })}
                        fill
                        sizes="(max-width: 860px) 80vw, 600px"
                        className={styles.photo}
                        priority={i === 0}
                        draggable={false}
                      />
                    </div>
                  </div>

                  <div
                    ref={(el) => {
                      labEls.current[i] = el;
                    }}
                    className={styles.label}
                  >
                    <span
                      className={styles.labelText}
                    >
                      {current.title}
                    </span>
                  </div>
                </div>
              ))}

              <svg
                ref={waveRef}
                className={styles.wave}
                viewBox="0 0 1000 36"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 20 C 150 12, 300 28, 500 18 S 850 12, 1000 20" />
              </svg>
            </div>

            {/* Gallery instructions and arrows */}
            <div className={styles.bottom}>
              <span
                className={`${styles.hint} ${
                  hint ? "" : styles.hintOff
                }`}
              >
                {t("dragToExplore")}
              </span>

              <div className={styles.arrows}>
                <button
                  type="button"
                  onClick={() =>
                    goTo(targetRef.current - 1)
                  }
                  disabled={active === 0}
                  aria-label={tGallery("previous")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goTo(targetRef.current + 1)
                  }
                  disabled={active === count - 1}
                  aria-label={tGallery("next")}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
