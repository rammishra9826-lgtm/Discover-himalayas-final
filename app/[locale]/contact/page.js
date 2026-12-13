import { getPageSeo } from "@/data/seo";
import { getLocale, getTranslations } from "next-intl/server";

import EnquiryForm from "@/components/EnquiryForm/EnquiryForm";
import SocialLinks from "@/components/SocialLinks/SocialLinks";

import { getTourOptions } from "@/data/tours/localized";
import { SITE } from "@/data/site";

import styles from "./contact.module.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Contact",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/contact",
      title,
      description,
    }),
  };
}

export default async function ContactPage({ searchParams }) {
  const locale = await getLocale();
  const t = await getTranslations("Contact");

  const { tour } = await searchParams;

  // Localized tour dropdown options
  // Preserve original English names for enquiry emails
  const options = [
    ...getTourOptions(locale),
    {
      id: "custom",
      name: t("customTour"),
      englishName: "Custom tour",
    },
  ];

  // Preserve original query parameter functionality
  const defaultTour = options.some(
    (o) => o.id === tour
  )
    ? tour
    : "";

  return (
    <section>
      <div className={`wrap ${styles.two}`}>
        <div>
          <h1 className={`pageTitle ${styles.accent}`}>
            {t("title")}
          </h1>

          <p className={`lead mute ${styles.lead}`}>
            {t("description")}
          </p>

          <EnquiryForm
            tours={options}
            defaultTour={defaultTour}
          />
        </div>

        <aside className={styles.card}>
          <div className={styles.addr}>
            <b>{SITE.name}</b>

            {SITE.addressLines.map((l, i) => (
              <span key={l}>
                {l}
                {i < SITE.addressLines.length - 1 && <br />}
              </span>
            ))}

            <p style={{ marginTop: 14 }}>
              <a href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              <br />

              <a href={SITE.phoneHref}>
                {SITE.phone}
              </a>
            </p>

            <div className={styles.divider} />

            <SocialLinks />
          </div>
        </aside>
      </div>
    </section>
  );
}
