
import { SITE } from "./site";
import { routing } from "../i18n/routing";

export const BASE_URL = SITE.url.replace(/\/+$/, "");

const OG_LOCALES = {
  en: "en_GB",
  de: "de_DE",
  nl: "nl_NL",
};

/**
 * Generate a locale-aware absolute URL.
 */
export function getLocalizedUrl(path = "/", locale = "en") {
  const normalizedPath =
    "/" + path.replace(/^\/+|\/+$/g, "");

  const prefix =
    locale === routing.defaultLocale
      ? ""
      : `/${locale}`;

  return (
    BASE_URL +
    prefix +
    (normalizedPath === "/" && prefix
      ? ""
      : normalizedPath)
  );
}

/**
 * Generate alternate language URLs.
 */
export function getLanguageAlternates(path = "/") {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [
      locale,
      getLocalizedUrl(path, locale),
    ])
  );

  return {
    ...languages,
    "x-default": getLocalizedUrl(
      path,
      routing.defaultLocale
    ),
  };
}

/**
 * Generate canonical and alternate metadata
 * for an individual page.
 */
export function getPageSeo({
  locale = "en",
  path = "/",
  title,
  description,
  type = "website",
  index = true,
}) {
  const canonical = getLocalizedUrl(path, locale);

  return {
    alternates: {
      canonical,
      ...(index
        ? { languages: getLanguageAlternates(path) }
        : {}),
    },

    openGraph: {
      siteName: SITE.name,
      type,
      url: canonical,
      locale: OG_LOCALES[locale] ?? OG_LOCALES.en,

      alternateLocale: routing.locales
        .filter((lang) => lang !== locale)
        .map((lang) => OG_LOCALES[lang]),

      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
    },

    ...(!index
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}
