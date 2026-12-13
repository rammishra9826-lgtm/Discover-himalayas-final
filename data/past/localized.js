
import { PAST } from "../past.js";

import pastDE from "./de.json";
import pastNL from "./nl.json";

const PAST_TRANSLATIONS = {
  de: pastDE,
  nl: pastNL,
};

/**
 * Return one localized past departure.
 * Preserve original tour IDs and video URLs.
 */
export function getLocalizedPastItem(
  index,
  locale = "en"
) {
  const original = PAST[index];

  if (!original) return null;

  const translation =
    PAST_TRANSLATIONS[locale]?.[index] ?? {};

  return {
    ...original,
    ...translation,
    tour: original.tour,
    video: original.video,
  };
}

/**
 * Return all past departures in their original order.
 * The order must match IMAGES.past.photos and groups.
 */
export function getLocalizedPast(locale = "en") {
  return PAST.map((_, index) =>
    getLocalizedPastItem(index, locale)
  );
}
