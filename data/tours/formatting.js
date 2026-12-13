
const LOCALE_MAP = {
  en: "en-IE",
  de: "de-DE",
  nl: "nl-NL",
};

const LABELS = {
  en: {
    onRequest: "On request",
    tbc: "TBC",
    lowland: "Lowland",
    max: "max",
  },
  de: {
    onRequest: "Auf Anfrage",
    tbc: "Noch offen",
    lowland: "Tiefland",
    max: "max.",
  },
  nl: {
    onRequest: "Op aanvraag",
    tbc: "Nog te bepalen",
    lowland: "Laagland",
    max: "max.",
  },
};

const REGIONS = {
  de: {
    "Western Ghats": "Westghats",
    "Konkan to Kanyakumari": "Von Konkan nach Kanyakumari",
    "North East": "Nordostindien",
  },
  nl: {
    "Western Ghats": "West-Ghats",
    "Konkan to Kanyakumari": "Van Konkan naar Kanyakumari",
    "North East": "Noordoost-India",
  },
};

/** Resolve a supported number-formatting locale. */
function resolveLocale(locale = "en") {
  return LOCALE_MAP[locale] ?? LOCALE_MAP.en;
}

/** Resolve localized fallback labels. */
function getLabels(locale = "en") {
  return LABELS[locale] ?? LABELS.en;
}

/** Format numbers while preserving missing values. */
export function formatNumber(value, locale = "en") {
  if (value == null) {
    return getLabels(locale).tbc;
  }

  return new Intl.NumberFormat(
    resolveLocale(locale)
  ).format(value);
}

/** Format EUR prices without currency conversion. */
export function formatPrice(value, locale = "en") {
  if (value == null) {
    return getLabels(locale).onRequest;
  }

  return `EUR ${formatNumber(value, locale)}`;
}

/** Translate a region for display purposes only. */
export function formatRegion(region, locale = "en") {
  return REGIONS[locale]?.[region] ?? region;
}

/** Format altitude without changing its numerical value. */
export function formatAltitude(
  altitude,
  locale = "en",
  showMax = false
) {
  const labels = getLabels(locale);

  if (altitude == null || altitude === "") {
    return labels.tbc;
  }

  if (altitude === "Lowland") {
    return labels.lowland;
  }

  const text = String(altitude).trim();

  const match = text.match(/^([\d,]+)\s*m$/i);

  if (match) {
    const metres = Number(match[1].replace(/,/g, ""));

    const formatted = `${formatNumber(
      metres,
      locale
    )} m`;

    return showMax
      ? `${formatted} ${labels.max}`
      : formatted;
  }

  // Preserve non-numerical altitude descriptions,
  // such as the existing Rajasthan description.
  return text;
}

/** Format missing specifications with optional brackets. */
export function formatMissing(
  value,
  locale = "en",
  brackets = false
) {
  if (value != null && value !== "") {
    return value;
  }

  const label = getLabels(locale).tbc;

  return brackets ? `[${label}]` : label;
}
