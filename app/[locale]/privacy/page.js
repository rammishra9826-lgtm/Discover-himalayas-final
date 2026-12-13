import { getPageSeo } from "@/data/seo";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Privacy",
  });

  const title = t("metadata.title");

  return {
    title,

    ...getPageSeo({
      locale,
      path: "/privacy",
      title,
      index: false,
    }),
  };
}

export default async function PrivacyPage() {
  const t = await getTranslations("Privacy");

  return (
    <section>
      <div className="wrap">
        <h1 className="pageTitle">
          {t("title")}
        </h1>

        {/* PLACEHOLDER from the client prototype:
            Privacy text still has to be supplied. */}

        <p
          className="mute"
          style={{ marginTop: 22 }}
        >
          {t("placeholder")}
        </p>
      </div>
    </section>
  );
}
