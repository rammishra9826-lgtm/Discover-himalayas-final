
import { useTranslations } from "next-intl";
import styles from "./StatusTag.module.css";
import { STATUS } from "@/data/site";

export default function StatusTag({ status }) {
  const t = useTranslations("JourneyCommon.status");

  const key = Object.prototype.hasOwnProperty.call(
    STATUS,
    status
  )
    ? status
    : "request";

  const s = STATUS[key];

  return (
    <span className={`${styles.tag} ${styles[s.tone]}`}>
      {t(key)}
    </span>
  );
}
