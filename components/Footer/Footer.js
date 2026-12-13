
"use client";

import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FOOTER_LINKS, SITE } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  const [done, setDone] = useState(false);

  // Translation hooks
  const t = useTranslations("Footer");
  const tNav = useTranslations("Navbar");

  // TODO: Connect to a newsletter service.
  const onSubmit = (e) => {
    e.preventDefault();
    setDone(true);
  };

  // Translate footer navigation links
  const getLinkLabel = (link) => {
    if (link.href === "/terms") {
      return t("terms");
    }

    if (link.href === "/privacy") {
      return t("privacy");
    }

    return link.key ? tNav(link.key) : link.label;
  };

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>

        {/* Brand and website information */}
        <div className={styles.brandCol}>
          <span className={styles.logoBlock}>
            <Image
              src="/logo/logo-foot.svg"
              alt={SITE.name}
              width={440}
              height={110}
              className={styles.logo}
            />

            <span className={styles.descriptor}>
              {t("description")}
              <br />
              {t("since")}
            </span>
          </span>

          <span>
            © {new Date().getFullYear()} {SITE.name},
            Naggar, Himachal Pradesh.
          </span>

          <span className={styles.credit}>
            {t("developer")}{" "}
            <a href="mailto:rammishra9826@gmail.com">
              Puneet Mishra
            </a>
          </span>
        </div>

        {/* Contact information */}
        <div className={styles.contact}>
          {SITE.addressOneLine}
          <br />

          <a href={SITE.phoneHref}>
            {SITE.phone}
          </a>
          {" · "}

          <a href={SITE.whatsapp}>
            WhatsApp
          </a>
          {" · "}

          <a href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>

        {/* Newsletter form */}
        <form
          className={styles.news}
          onSubmit={onSubmit}
        >
          <label htmlFor="nl">
            {t("newsletter")}
          </label>

          <span>
            <input
              id="nl"
              type="email"
              required
              placeholder={t("emailPlaceholder")}
            />

            <button className="btn" type="submit">
              {done ? t("thankYou") : t("signUp")}
            </button>
          </span>
        </form>

        {/* Footer navigation links */}
        <div className={styles.links}>
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {getLinkLabel(link)}
            </Link>
          ))}
        </div>

      </div>
    </footer>
  );
}
