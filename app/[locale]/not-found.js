
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <section>
      <div
        className="wrap"
        style={{ maxWidth: 760 }}
      >
        <div className="kicker">404</div>

        <h1 className="pageTitle">
          {t("title")}
        </h1>

        <p
          className="lead mute"
          style={{ marginTop: 22 }}
        >
          {t("description")}
        </p>

        <div className="actions">
          <Link
            className="btn solid"
            href="/journeys"
          >
            {t("journeys")}
          </Link>

          <Link
            className="btn"
            href="/"
          >
            {t("home")}
          </Link>
        </div>
      </div>
    </section>
  );
}
