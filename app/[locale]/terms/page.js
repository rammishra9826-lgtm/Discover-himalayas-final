import { getPageSeo } from "@/data/seo";
import { getTranslations } from "next-intl/server";
import styles from "./terms.module.css";
import { SITE } from "@/data/site";




export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Terms",
  });

  const title = t("metadata.title");
  const description = t("metadata.description");

  return {
    title,
    description,

    ...getPageSeo({
      locale,
      path: "/terms",
      title,
      description,
    }),
  };
}


export default async function TermsPage() {
  const t = await getTranslations("Terms");

  return (
    <section>
      <div className={`wrap ${styles.page}`}>
        <h1 className="pageTitle">
          {t("title")}
        </h1>

        <p
          className="lead mute"
          style={{ marginTop: 22 }}
        >
          {t("intro")}
        </p>

        {/* Booking */}

        <h3>{t("booking.title")}</h3>

        <p>{t("booking.description")}</p>

        {/* Cancellation */}

        <h3>{t("cancellation.title")}</h3>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t("cancellation.when")}</th>
              <th>{t("cancellation.retained")}</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>
                {t("cancellation.row1.period")}
              </td>
              <td>
                {t("cancellation.row1.amount")}
              </td>
            </tr>

            <tr>
              <td>
                {t("cancellation.row2.period")}
              </td>
              <td>
                {t("cancellation.row2.amount")}
              </td>
            </tr>

            <tr>
              <td>
                {t("cancellation.row3.period")}
              </td>
              <td>
                {t("cancellation.row3.amount")}
              </td>
            </tr>
          </tbody>
        </table>

        <p>{t("cancellation.description")}</p>

        {/* Motorcycle deposit */}

        <h3>{t("motorcycleDeposit.title")}</h3>

        <p>{t("motorcycleDeposit.description")}</p>

        {/* Payment */}

        <h3>{t("payment.title")}</h3>

        <div className={styles.panel}>
          <p style={{ margin: 0 }}>
            <b>{t("payment.accountHolder")}</b>{" "}
            Discover Himalayas
            <br />

            <b>{t("payment.bank")}</b>{" "}
            Punjab National Bank, Naggar 175130,
            Kullu, Himachal Pradesh, India
            <br />

            <b>{t("payment.accountNumber")}</b>{" "}
            2705 0021 0000 6393
            &nbsp;·&nbsp;
            <b>{t("payment.swift")}</b>{" "}
            PUNBINBBISB
            &nbsp;·&nbsp;
            <b>{t("payment.ifsc")}</b>{" "}
            PUNB0270500
            <br />

            <span className="mute">
              {t("payment.instructions")}
            </span>
          </p>
        </div>

        {/* Registered office */}

        <h3>{t("registeredOffice.title")}</h3>

        <p className="mute">
          {t("registeredOffice.description")}
        </p>
      </div>
    </section>
  );
}
