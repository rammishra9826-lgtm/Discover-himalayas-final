
import { routing } from "@/i18n/routing";

import { TOURS } from "@/data/tours";
import { POSTS } from "@/data/posts";

import {
  getLocalizedUrl,
  getLanguageAlternates,
} from "@/data/seo";

// Static pages eligible for search indexing.
const STATIC_ROUTES = [
  "/",
  "/about",
  "/crew",
  "/fleet",
  "/custom-tours",
  "/faq",
  "/contact",
  "/journeys",
  "/past-journeys",
  "/journal",
  "/terms",
];

export default function sitemap() {
  // Generate routes for all existing journeys.
  const journeyRoutes = Object.keys(TOURS).map(
    (slug) => `/journeys/${slug}`
  );

  // Include only published Journal articles.
  const journalRoutes = POSTS.filter(
    (post) => post.id
  ).map(
    (post) => `/journal/${post.id}`
  );

  // Combine all indexable routes.
  const routes = [
    ...new Set([
      ...STATIC_ROUTES,
      ...journeyRoutes,
      ...journalRoutes,
    ]),
  ];

  // Generate every route in all supported languages.
  return routes.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: getLocalizedUrl(path, locale),

      alternates: {
        languages: getLanguageAlternates(path),
      },
    }))
  );
}
