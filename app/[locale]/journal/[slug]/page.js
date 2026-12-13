import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import PageHero from "@/components/PageHero/PageHero";
import PostCard from "@/components/PostCard/PostCard";
import TourArt from "@/components/TourArt/TourArt";

import { POSTS } from "@/data/posts";
import { IMAGES } from "@/data/images";

import {
  getLocalizedPost,
  getLocalizedPosts,
} from "@/data/posts/localized";

import { getLocalizedTour } from "@/data/tours/localized";

import {
  formatPrice,
  formatAltitude,
  formatRegion,
} from "@/data/tours/formatting";

import styles from "./post.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.filter((p) => p.id).map((p) => ({
    slug: p.id,
  }));
}
export async function generateMetadata({ params }) {
  const { locale, slug } = await params;

  const post = getLocalizedPost(slug, locale);

  if (!post) return {};

  const title = post.t;
  const description = post.d;

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: `/journal/${slug}`,
      title,
      description,
      type: "article",
    }),
  };
}

export default async function PostPage({ params }) {
  const { locale, slug } = await params;

  const post = getLocalizedPost(slug, locale);

  if (!post) notFound();

  const tr = await getTranslations({
    locale,
    namespace: "JournalDetail",
  });

  const jc = await getTranslations({
    locale,
    namespace: "JourneyCommon",
  });

  const t = getLocalizedTour(post.tour, locale);

  const next = t
    ? t.dates.find(
        (d) => d[1] !== "full" && d[1] !== "request"
      )
    : null;

  const related = getLocalizedPosts(locale)
    .filter(
      (p) =>
        p.id !== post.id &&
        (p.tour === post.tour || !p.tour)
    )
    .slice(0, 3);

  const region = t
    ? formatRegion(t.region, locale)
    : "";

  return (
    <>
      <PageHero
        src={IMAGES.journal[post.id]?.hero}
        label={post.hero}
        kicker={`${post.k}${t ? " · " + region : ""}`}
        title={post.t}
        titleMax="18ch"
        titleSize="clamp(34px, 5vw, 68px)"
        meta={`${post.date} · ${tr("readingTime", {
          count: post.mins,
        })}`}
        height="min(60vh, 560px)"
      />

      <section className={styles.section}>
        <div className="wrap">

          {/* Localized article HTML */}
          <div
            className={styles.article}
            dangerouslySetInnerHTML={{
              __html: post.body,
            }}
          />

          {/* Associated journey */}
          {t && (
            <Link
              className={styles.tourcard}
              href={`/journeys/${post.tour}`}
            >
              <div className={styles.pic}>
                <TourArt id={post.tour} />
              </div>

              <div>
                <div className="kicker">
                  {tr("journey.kicker")}
                </div>

                <h3>{t.name}</h3>

                <p>
                  {region}
                  {" · "}

                  {jc("labels.duration", {
                    count: t.days,
                  })}

                  {" · "}

                  {formatAltitude(
                    t.alt,
                    locale,
                    true
                  )}

                  {next
                    ? ` · ${tr(
                        "journey.nextDeparture",
                        {
                          date: next[0],
                        }
                      )}`
                    : ""}

                  {" · "}

                  {formatPrice(t.rider, locale)}
                </p>

                <span className="more">
                  {tr("journey.cta")} →
                </span>
              </div>
            </Link>
          )}

          {/* Related articles */}
          <div
            className="sectionHead"
            style={{ margin: "72px 0 24px" }}
          >
            <h2>{tr("related.title")}</h2>

            <Link
              className="more"
              href="/journal"
            >
              {tr("related.allEntries")} →
            </Link>
          </div>

          <div className={styles.related}>
            {related.map((p, i) => (
              <PostCard
                key={p.t}
                post={p}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
