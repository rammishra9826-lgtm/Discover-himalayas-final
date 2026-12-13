
import { TOURS, ORDER } from "../tours.js";

import toursDE from "./de.json";
import toursNL from "./nl.json";

// Available tour translations
const TOUR_TRANSLATIONS = {
  de: toursDE,
  nl: toursNL,
};

// Return an individual localized tour
export function getLocalizedTour(id, locale = "en") {
  const original = TOURS[id];

  if (!original) return null;

  const translations = TOUR_TRANSLATIONS[locale] || {};

  return {
    ...original,
    ...(translations[id] || {}),
  };
}

// Return all localized tours as an object
export function getLocalizedTours(locale = "en") {
  return Object.fromEntries(
    Object.keys(TOURS).map((id) => [
      id,
      getLocalizedTour(id, locale),
    ])
  );
}

// Return localized dropdown options
// Preserve original English names for enquiry submissions
export function getTourOptions(locale = "en") {
  return ORDER.map((id) => ({
    id,
    name: getLocalizedTour(id, locale).name,
    englishName: TOURS[id].name,
  }));
}

// Return the original English tour name
export function getEnglishTourName(id) {
  if (!id) return "Not sure yet";

  if (id === "custom") return "Custom tour";

  return TOURS[id]?.name || "Custom tour";
}
