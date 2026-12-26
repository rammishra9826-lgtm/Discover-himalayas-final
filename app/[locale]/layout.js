
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";


import "../globals.css";

import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import ScrollProgress from "@/components/ScrollProgress/ScrollProgress";

import { SITE } from "@/data/site";

import {
  NextIntlClientProvider,
  hasLocale,
} from "next-intl";

import {
  setRequestLocale,
  getTranslations,
} from "next-intl/server";

import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "SEO",
  });

  return {
    metadataBase: new URL(SITE.url),

    title: {
      default: `${SITE.name} — ${t("tagline")}`,
      template: `%s · ${SITE.name}`,
    },

    description: t("description"),

    icons: {
      icon: "/favicon.png",
    },

    openGraph: {
      siteName: SITE.name,
      type: "website",
    },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function RootLayout({
  children,
  params,
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
    >
      <body>
        <NextIntlClientProvider>
          <ScrollProgress />
          <Navbar />

          <main>{children}</main>

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
