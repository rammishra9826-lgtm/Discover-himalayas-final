import { getPageSeo } from "@/data/seo";
import { getTranslations } from "next-intl/server";

import { getPrivacy, CONTACT } from "@/data/privacy";
import styles from "./privacy.module.css";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "Privacy",
  });

  const title = t("metadata.title");

  return {
    title,

    ...getPageSeo({
      locale,
      path: "/privacy",
      title,
      index: false,
    }),
  };
}

// Turns {email} and {phone} in the text into clickable links.
function Text({ children }) {
  return children.split(/(\{email\}|\{phone\})/).map((part, i) => {
    if (part === "{email}") {
      return (
        <a key={i} href={`mailto:${CONTACT.EMAIL}`}>
          {CONTACT.EMAIL}
        </a>
      );
    }
    if (part === "{phone}") {
      return (
        <a key={i} href={`tel:${CONTACT.PHONE_HREF}`}>
          {CONTACT.PHONE_DISPLAY}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }) {
  switch (block.type) {
    case "p":
      return (
        <p className={styles.p}>
          <Text>{block.text}</Text>
        </p>
      );

    case "list":
      return (
        <ul className={styles.list}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "labelled":
      return (
        <ul className={`${styles.list} ${block.plain ? styles.plain : ""}`}>
          {block.items.map((item) => (
            <li key={item.label}>
              <strong>{item.label}</strong> {item.text}
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} data-label={block.head[i]}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  const t = await getTranslations("Privacy");
  const content = getPrivacy(locale);

  return (
    <section>
      <div className="wrap">
        <div className={styles.body}>
          <h1 className="pageTitle">{t("title")}</h1>

          <p className={`lead ${styles.lead}`}>{content.intro}</p>
          <p className={`mute ${styles.updated}`}>{content.updated}</p>

          {content.sections.map((section) => (
            <div key={section.heading} className={styles.block}>
              <h2>{section.heading}</h2>
              {section.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ))}

          <p className={`mute ${styles.footer}`}>
            <Text>{content.footer}</Text>
          </p>
        </div>
      </div>
    </section>
  );
}