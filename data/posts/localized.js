
import { POSTS } from "../posts.js";

import postsDE from "./de.json";
import postsNL from "./nl.json";

const POST_TRANSLATIONS = {
  de: postsDE,
  nl: postsNL,
};

/**
 * Return a localized article by its original array index.
 * Preserve publication status, slug, associated tour
 * and reading time.
 */
export function getLocalizedPostByIndex(
  index,
  locale = "en"
) {
  const original = POSTS[index];

  if (!original) return null;

  const translation =
    POST_TRANSLATIONS[locale]?.[index] ?? {};

  return {
    ...original,
    ...translation,

    id: original.id,
    tour: original.tour,
    mins: original.mins,
  };
}

/**
 * Return all Journal entries in their original order.
 */
export function getLocalizedPosts(locale = "en") {
  return POSTS.map((_, index) =>
    getLocalizedPostByIndex(index, locale)
  );
}

/**
 * Find a published article by its original slug.
 */
export function getLocalizedPost(
  slug,
  locale = "en"
) {
  if (!slug) return null;

  const index = POSTS.findIndex(
    (post) => post.id && post.id === slug
  );

  if (index === -1) return null;

  return getLocalizedPostByIndex(index, locale);
}
