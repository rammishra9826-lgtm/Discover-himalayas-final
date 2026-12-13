import { getPageSeo } from "@/data/seo";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SITE } from "@/data/site";

import PageHero from "@/components/PageHero/PageHero";
import FleetSlider from "@/components/FleetSlider/FleetSlider";
import Gallery from "@/components/MediaFrame/Gallery";
import Band from "@/components/Band/Band";
import Quote from "@/components/Quote/Quote";
import FadeIn from "@/components/FadeIn/FadeIn";
import Testimonials from "@/components/Testimonials/Testimonials";

import { IMAGES } from "@/data/images";
import { TESTIMONIALS } from "@/data/testimonials";

import styles from "./page.module.css";



export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "SEO",
  });

  const title = `${SITE.name} — ${t("tagline")}`;
  const description = t("description");

  return {
    title: {
      absolute: title,
    },

    description,

    ...getPageSeo({
      locale,
      path: "/",
      title,
      description,
    }),
  };
}

export default function Home() {
  const t = useTranslations("Home");

  const g = IMAGES.home.gallery;

  // Homepage gallery
  const galleryItems = [
    {
      src: g[0],
      label: t("gallery.image1"),
      ratio: "3:2",
      sizes: "(max-width: 860px) 100vw, 50vw",
    },
    {
      src: g[1],
      label: t("gallery.image2"),
      ratio: "4:5",
      sizes: "25vw",
    },
    {
      src: g[2],
      label: t("gallery.image3"),
      ratio: "4:5",
      sizes: "25vw",
    },
    {
      src: g[3],
      label: t("gallery.image4"),
      ratio: "4:5",
      sizes: "25vw",
    },
    {
      src: g[4],
      label: t("gallery.image5"),
      ratio: "4:5",
      sizes: "25vw",
    },
  ];

  // Custom tours slideshow
  const customSlides = IMAGES.home.customSlides.map(
    (src, i) => ({
      src,
      label: t("customTours.slideLabel", {
        number: i + 1,
      }),
    })
  );

  // Fleet slideshow
  const fleetSlides = IMAGES.home.fleetSlides.map(
    (src, i) => ({
      src,
      label: t("fleet.slideLabel", {
        number: i + 1,
        total: IMAGES.home.fleetSlides.length,
      }),
    })
  );

  return (
    <>
      {/* Hero section */}
      <PageHero
        src={IMAGES.home.heroVideo}
        video
        label={t("hero.label")}
        title={t("hero.title")}
        titleMax="16ch"
        lead={t("hero.lead")}
        height="max(460px, min(88vh, 760px))"
      >
        <Link className="btn ochre" href="/journeys">
          {t("hero.button")}
        </Link>
      </PageHero>

      {/* Introduction section */}
      <section className={styles.intro}>
        <div className="wrap">
          <p>{t("intro")}</p>
        </div>
      </section>

      {/* Image gallery */}
      <section className={styles.tight}>
        <div className="wrap">
          <Gallery items={galleryItems} />
        </div>
      </section>

      {/* Crew introduction */}
      <section className={styles.tight}>
        <div className="wrap">
          <FadeIn>
            <Band
              image={{
                src: IMAGES.home.people,
                label: t("people.imageLabel"),
                ratio: "4:5",
              }}
            >
              <h2>{t("people.title")}</h2>

              <p>{t("people.paragraph1")}</p>

              <p>{t("people.paragraph2")}</p>

              <p>
                <Link className="more" href="/crew">
                  {t("people.button")}
                </Link>
              </p>

              <div className={styles.quoteWrap}>
                <Quote cite={t("people.quoteCite")}>
                  {t("people.quote")}
                </Quote>
              </div>
            </Band>
          </FadeIn>
        </div>
      </section>

      {/* Fleet section */}
      <section className={styles.tight}>
        <div className="wrap">
          <FleetSlider
            slides={fleetSlides}
            aspect="21 / 9"
          />

          <div className={`sectionHead ${styles.fleetHead}`}>
            <div>
              <h2>{t("fleet.title")}</h2>

              <p className="lead mute">
                {t("fleet.description")}
              </p>
            </div>

            <Link className="more" href="/fleet">
              {t("fleet.button")}
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className={styles.tight}>
        <div className="wrap">
          <h2>{t("testimonials.title")}</h2>

          <div>
            <Testimonials items={TESTIMONIALS} />
          </div>
        </div>
      </section>

      {/* Custom tours section */}
      <section className={styles.tight}>
        <div className="wrap">
          <FadeIn>
            <Band
              flip
              image={{
                slides: customSlides,
              }}
            >
              <div className="kicker">
                {t("customTours.kicker")}
              </div>

              <h2 style={{ maxWidth: "16ch" }}>
                {t("customTours.title")}
              </h2>

              <p>{t("customTours.description")}</p>

              <div
                className="actions"
                style={{ marginTop: 24 }}
              >
                <Link
                  className="btn solid"
                  href="/custom-tours"
                >
                  {t("customTours.learnMore")}
                </Link>

                <Link
                  className="btn"
                  href="/contact?tour=custom"
                >
                  {t("customTours.startPlanning")}
                </Link>
              </div>
            </Band>
          </FadeIn>
        </div>
      </section>

      {/* Final call-to-action */}
      <section className={styles.tight}>
        <div className={`wrap ${styles.center}`}>
          <Link className="btn lake" href="/journeys">
            {t("finalButton")}
          </Link>
        </div>
      </section>
    </>
  );
}
