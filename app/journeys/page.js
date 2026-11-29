import PageHero from "@/components/PageHero/PageHero";
import UpcomingCard from "@/components/UpcomingCard/UpcomingCard";
import FadeIn from "@/components/FadeIn/FadeIn";
import { ORDER } from "@/data/tours";
import { IMAGES } from "@/data/images";
import styles from "./journeys.module.css";

export const metadata = {
  title: "Journeys",
  description: "Eight guided motorcycle journeys for 2027: Ladakh, Mustang, Bhutan, Zanskar, Spiti, Rajasthan, Goa and Konkan to Kanyakumari.",
};

export default function JourneysPage() {
  return (
    <>
      <PageHero
        src={IMAGES.journeys.hero}
        label="Drone still: group riding toward a pass, early morning"
        kicker="Journeys · 2027"
        title="journeys"
      />
      <section>
        <div className="wrap">
          <p className={`lead mute ${styles.lead}`}>
            The landscape changes a little every day: pine forest, then the Sutlej gorge, then no trees at all. Kunzum Pass and Chandratal close the loop back into Lahaul and down to Naggar.
          </p>
          <div className={styles.upcoming}>
            {ORDER.map((id, i) => (
              <FadeIn key={id}>
                <UpcomingCard id={id} index={i} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
