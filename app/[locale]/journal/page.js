import { getPageSeo } from "@/data/seo";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";

import PostCard from "@/components/PostCard/PostCard";
import { getLocalizedPosts } from "@/data/posts/localized";
import images from "@/data/images";


export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Journal",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/journal",
      title,
      description,
    }),
  };
}

export default async function JournalPage() {
  const locale = await getLocale();

  const t = await getTranslations("Journal");

  const posts = getLocalizedPosts(locale);

  return (
    <section>
      <div className="wrap">
        <h1 className="pageTitle">
          {t("title")}
        </h1>

        <p
          className="lead mute"
          style={{ marginTop: 22 }}
        >
          {t("intro")}
        </p>

        <div style={{ marginTop: 24 }}>
          {posts.map((p, i) => (
            <PostCard
              key={p.t}
              post={p}
              index={i}
              variant="list"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
