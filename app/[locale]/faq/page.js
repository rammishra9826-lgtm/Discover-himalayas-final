import { getPageSeo } from "@/data/seo";
import { getLocale, getTranslations } from "next-intl/server";

import Accordion from "@/components/Accordion/Accordion";
import { getFAQ } from "@/data/faq";

import "./faq.modlue.css";

// Locale-specific page metadata
export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "FAQ",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/faq",
      title,
      description,
    }),
  };
}

export default async function FaqPage() {
  const locale = await getLocale();
  const t = await getTranslations("FAQ");

  // Select FAQ data according to the current language
  const localizedFAQ = getFAQ(locale);

  return (
    <section>
      <div className="wrap" style={{ maxWidth: 860 }}>
        <h1 className="pageTitle">
          {t("title")}
        </h1>

        <div style={{ marginTop: 32 }}>
          <Accordion items={localizedFAQ} />
        </div>
      </div>
    </section>
  );
}
