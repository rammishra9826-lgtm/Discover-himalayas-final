
"use client";

import { useState, useEffect } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { motion } from "framer-motion";
import { NAV, SITE } from "@/data/site";
import styles from "./Navbar.module.css";

/** Smoothly scrolls the page to target (px) with easing. */
function smoothScrollTo(target = 0) {
  const start = window.scrollY;
  const distance = target - start;

  if (Math.abs(distance) < 2) return;

  const duration = Math.min(
    1600,
    Math.max(700, Math.abs(distance) * 0.35)
  );

  const easeInOutCubic = (t) =>
    t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;

  let startTime = null;
  let rafId = null;

  const stop = () => {
    cancelAnimationFrame(rafId);

    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("keydown", stop);
  };

  // Stop animation if the user scrolls manually
  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("keydown", stop);

  const step = (now) => {
    if (startTime === null) startTime = now;

    const t = Math.min(1, (now - startTime) / duration);

    window.scrollTo({
      top: start + distance * easeInOutCubic(t),
      behavior: "instant",
    });

    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  rafId = requestAnimationFrame(step);
}

// Supported website languages
const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "nl", name: "Nederlands" },
];

export default function Navbar() {
  // Internationalization hooks
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Navbar");

  // Navbar states
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(null);

  // Close the mobile menu whenever the page or language changes
  useEffect(() => {
    setOpen(false);
  }, [pathname, locale]);

  // Shrink navbar and apply glass effect on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the mobile menu when the screen becomes wider
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1181px)");

    const onChange = () => {
      if (mq.matches) setOpen(false);
    };

    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, []);

  // Lock page scrolling while mobile menu is open
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Check whether a navigation link is active
  const isActive = (href) =>
    pathname === href || pathname.startsWith(href + "/");

  // Switch website language
  const changeLanguage = (language) => {
    if (language === locale) return;

    // Preserve current page, query parameters and URL fragment
    const currentUrl =
      pathname +
      window.location.search +
      window.location.hash;

    setOpen(false);
    setHovered(null);

    router.replace(currentUrl, {
      locale: language,
      scroll: false,
    });
  };

  // Smoothly scroll to the top when clicking the logo on homepage
  const onLogoClick = (e) => {
    setOpen(false);

    if (pathname === "/") {
      e.preventDefault();
      smoothScrollTo(0);
    }
  };

  return (
    <nav
      className={`${styles.nav} ${
        scrolled ? styles.scrolled : ""
      }`}
      aria-label="Main"
    >
      {/* Background overlay for mobile menu */}
      <div
        className={`${styles.scrim} ${
          open ? styles.scrimOn : ""
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <div className={`wrap ${styles.row}`}>

        {/* Website logo */}
        <Link
          href="/"
          className={styles.brand}
          aria-label={`${SITE.name} home`}
          onClick={onLogoClick}
        >
          <Image
            src="/logo/logo-nav.svg"
            alt={SITE.name}
            width={165}
            height={40}
            priority
            className={styles.logo}
          />
        </Link>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>

        {/* Navigation menu */}
        <ul
          id="menu"
          className={`${styles.list} ${
            open ? styles.open : ""
          }`}
          onMouseLeave={() => setHovered(null)}
        >
          {NAV.map((item, i) => (
            <li
              key={item.href}
              style={{ "--i": i }}
              onMouseEnter={() => setHovered(item.href)}
            >
              <Link
                href={item.href}
                className={styles.link}
                aria-current={
                  isActive(item.href) ? "page" : undefined
                }
              >
                {/* Animated hover effect */}
                {hovered === item.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className={styles.hoverPill}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 38,
                    }}
                  />
                )}

                {/* Translated navigation label */}
                {t(item.key)}

                {/* Active page underline */}
                {isActive(item.href) && (
                  <motion.span
                    layoutId="nav-underline"
                    className={styles.underline}
                  />
                )}
              </Link>
            </li>
          ))}

          {/* Language selector */}
          <li
            className={styles.lang}
            style={{ "--i": NAV.length }}
            aria-label="Language"
          >
            {LANGUAGES.map((language) => (
              <button
                key={language.code}
                type="button"
                className={
                  locale === language.code
                    ? styles.langOn
                    : ""
                }
                aria-pressed={locale === language.code}
                aria-label={language.name}
                title={language.name}
                lang={language.code}
                onClick={() => changeLanguage(language.code)}
              >
                {language.code.toUpperCase()}
              </button>
            ))}
          </li>
        </ul>
      </div>
    </nav>
  );
}
