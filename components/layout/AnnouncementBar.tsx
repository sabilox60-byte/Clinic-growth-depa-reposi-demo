"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function AnnouncementBar() {
  const t = useTranslations();
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="announce">
      <div className="container">
        <span className="dot" />
        <span>
          {t("announce_text")} <em>{t("announce_em")}</em>
        </span>
        <button
          className="close-btn"
          onClick={() => setOpen(false)}
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  );
}
