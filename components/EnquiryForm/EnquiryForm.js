
"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";

import { SITE } from "@/data/site";
import styles from "./EnquiryForm.module.css";

/**
 * Custom dropdown.
 * Translated option names are displayed while
 * original tour identifiers are submitted.
 */

function JourneySelect({ tours, value, onChange }) {
  const t = useTranslations("EnquiryForm");

  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const all = [
    {
      id: "",
      name: t("dropdown.notSure"),
    },
    ...tours,
  ];

  const current =
    all.find((o) => o.id === value) ?? all[0];

  useEffect(() => {
    function onDoc(e) {
      if (
        ref.current &&
        !ref.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", onDoc);

    return () =>
      document.removeEventListener("mousedown", onDoc);
  }, []);

  function onKey(e) {
    if (e.key === "Escape") {
      setOpen(false);
    }

    if (
      e.key === "ArrowDown" ||
      e.key === "ArrowUp"
    ) {
      e.preventDefault();

      const i = all.findIndex(
        (o) => o.id === value
      );

      const n =
        e.key === "ArrowDown"
          ? Math.min(i + 1, all.length - 1)
          : Math.max(i - 1, 0);

      onChange(all[n].id);
      setOpen(true);
    }
  }

  return (
    <div className={styles.field} ref={ref}>
      <span className={styles.lbl}>
        {t("fields.journey")}
      </span>

      <input
        type="hidden"
        name="tour"
        value={value}
      />

      <button
        type="button"
        className={`${styles.selectBtn} ${
          open ? styles.selectOpen : ""
        }`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{current.name}</span>

        <i
          className={styles.chev}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          className={styles.menu}
          role="listbox"
        >
          {all.map((o) => (
            <li
              key={o.id || "none"}
              role="option"
              aria-selected={o.id === value}
              className={`${styles.opt} ${
                o.id === value
                  ? styles.optSel
                  : ""
              }`}
              onClick={() => {
                onChange(o.id);
                setOpen(false);
              }}
            >
              {o.name}

              {o.id === value && (
                <span aria-hidden="true">✓</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Multilingual enquiry form.
 *
 * Sends enquiries to /api/enquiry.
 * Preserves English tour names in backend emails.
 * Falls back to the visitor's email application
 * when the API returns status 501.
 */

export default function EnquiryForm({
  tours,
  defaultTour = "",
}) {
  const t = useTranslations("EnquiryForm");

  const [state, setState] = useState("idle");
  const [tour, setTour] = useState(defaultTour);

  async function onSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;

    const data = Object.fromEntries(
      new FormData(form)
    );

    // Find the selected tour
    const selectedTour = tours.find(
      (item) => item.id === data.tour
    );

    // Keep enquiry email tour names in English.
    // Fall back to the original name property
    // for compatibility with existing pages.
    const tourName = data.tour
      ? selectedTour?.englishName ??
        selectedTour?.name ??
        "Custom tour"
      : "Not sure yet";

    setState("sending");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...data,
          tourName,
        }),
      });

      // Successful submission
      if (res.ok) {
        setState("sent");

        form.reset();
        setTour(defaultTour);

        return;
      }

      // Email service not configured:
      // preserve original email application fallback
      if (res.status === 501) {
        const body =
          `Name: ${data.name}\n` +
          `Journey: ${tourName}\n` +
          `Preferred departure: ${data.dates || "-"}\n` +
          `Riders: ${data.riders}  Pillions: ${data.pillions}\n\n` +
          `${data.msg || ""}`;

        window.location.href =
          `mailto:${SITE.email}` +
          `?subject=${encodeURIComponent(
            "Journey enquiry: " + tourName
          )}` +
          `&body=${encodeURIComponent(body)}`;

        setState("idle");

        return;
      }

      setState("error");
    } catch {
      setState("error");
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
    >
      {/* Name and email */}
      <div className={styles.row}>
        <label>
          {t("fields.name")}

          <input
            name="name"
            required
            autoComplete="name"
          />
        </label>

        <label>
          {t("fields.email")}

          <input
            name="email"
            type="email"
            required
            autoComplete="email"
          />
        </label>
      </div>

      {/* Journey and departure date */}
      <div className={styles.row}>
        <JourneySelect
          tours={tours}
          value={tour}
          onChange={setTour}
        />

        <label>
          {t("fields.dates")}

          <input
            name="dates"
            placeholder={t("placeholders.dates")}
          />
        </label>
      </div>

      {/* Riders and pillions */}
      <div className={styles.row}>
        <label>
          {t("fields.riders")}

          <input
            name="riders"
            type="number"
            min="1"
            defaultValue="1"
          />
        </label>

        <label>
          {t("fields.pillions")}

          <input
            name="pillions"
            type="number"
            min="0"
            defaultValue="0"
          />
        </label>
      </div>

      {/* Additional message */}
      <label>
        {t("fields.message")}

        <textarea
          name="msg"
          placeholder={t("placeholders.message")}
        />
      </label>

      {/* Original spam protection */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className={styles.trap}
        aria-hidden="true"
      />

      {/* Submit button */}
      <div>
        <button
          className={`btn solid ${styles.submit}`}
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending"
            ? t("buttons.sending")
            : t("buttons.submit")}
        </button>
      </div>

      {/* Submission status */}
      <p
        className={`${styles.status} ${
          state === "sent" ? styles.ok : ""
        }`}
        role="status"
      >
        {state === "sent" &&
          t("status.sent")}

        {state === "error" &&
          t("status.error", {
            email: SITE.email,
          })}

        {state === "idle" &&
          t("status.idle")}
      </p>
    </form>
  );
}
