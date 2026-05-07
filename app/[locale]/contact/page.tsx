"use client";

import { useTranslations, useLocale } from "next-intl";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Overline from "@/components/shared/Overline";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import { useState } from "react";

function ContactForm() {
  const t = useTranslations();
  const [sent, setSent] = useState(false);
  const [fields, setFields] = useState({
    name: "", clinic: "", city: "", web: "", ig: "", challenge: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hello, I'd like to inquire about working with Clinic Growth Department.

Name: ${fields.name}
Clinic: ${fields.clinic}
City: ${fields.city}
Website: ${fields.web || "—"}
Instagram: ${fields.ig || "—"}

Challenge: ${fields.challenge}`;
    window.open(whatsappUrl(body), "_blank");
    setSent(true);
  };

  if (sent) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <p style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 22, color: "var(--navy-1)" }}>
          Opening WhatsApp…
        </p>
        <p style={{ fontSize: 14, color: "var(--slate-2)", marginTop: 8 }}>
          Your brief has been prepared. Complete it in WhatsApp.
        </p>
        <button
          className="btn btn--ghost btn--sm"
          style={{ marginTop: 16 }}
          onClick={() => setSent(false)}
        >
          Start over
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form-light" onSubmit={handleSubmit}>
      {[
        { key: "name", label: t("co_f_name"), ph: t("co_f_name_ph"), required: true },
        { key: "clinic", label: t("co_f_clinic"), ph: t("co_f_clinic_ph"), required: true },
        { key: "city", label: t("co_f_city"), ph: t("co_f_city_ph"), required: true },
        { key: "web", label: t("co_f_web"), ph: t("co_f_web_ph"), required: false },
        { key: "ig", label: t("co_f_ig"), ph: t("co_f_ig_ph"), required: false },
      ].map((f) => (
        <div key={f.key} className="field">
          <label>{f.label}{f.required && " *"}</label>
          <input
            className="input"
            type="text"
            placeholder={f.ph}
            required={f.required}
            value={fields[f.key as keyof typeof fields]}
            onChange={(e) => setFields((prev) => ({ ...prev, [f.key]: e.target.value }))}
          />
        </div>
      ))}
      <div className="field">
        <label>{t("co_f_challenge")} *</label>
        <textarea
          className="input"
          placeholder={t("co_f_challenge_ph")}
          required
          value={fields.challenge}
          onChange={(e) => setFields((prev) => ({ ...prev, challenge: e.target.value }))}
        />
      </div>
      <button type="submit" className="btn btn--navy">
        {t("co_f_send")}
      </button>
    </form>
  );
}

export default function ContactPage() {
  const t = useTranslations();

  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main className="page-enter">
        {/* Hero */}
        <section className="hero" style={{ padding: "120px 0 80px" }}>
          <div className="container" style={{ maxWidth: 820 }}>
            <Overline>{t("co_overline")}</Overline>
            <h1 className="serif-h1">
              {t("co_h1_pre")}
              <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>{t("co_h1_em")}</em>
            </h1>
            <p className="lead">{t("co_sub")}</p>
          </div>
        </section>

        {/* Paths */}
        <section className="section section--alt">
          <div className="container">
            <div className="contact-paths">
              {/* WhatsApp */}
              <div className="contact-path-card primary">
                <span className="card-lbl">{t("co_fast")}</span>
                <h3>{t("co_wa_h")}</h3>
                <p>{t("co_wa_p")}</p>
                <a
                  href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary pulse-btn"
                >
                  {t("co_wa_btn")}
                </a>
                <p style={{ marginTop: 16, fontSize: 12, color: "rgba(248,246,240,0.45)", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
                  {t("co_wa_note")}
                </p>
              </div>

              {/* Email form */}
              <div className="contact-path-card">
                <span className="card-lbl">{t("co_or")}</span>
                <h3>{t("co_em_h")}</h3>
                <p>{t("co_em_p")}</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Direct info */}
        <section className="section">
          <div className="container">
            <h2 className="serif-h2" style={{ marginBottom: 40 }}>{t("co_direct")}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32 }}>
              {/* Legal entity */}
              <div>
                <div className="overline" style={{ marginBottom: 12 }}>Legal</div>
                <p style={{ fontSize: 13, color: "var(--slate-2)", lineHeight: 1.8, margin: 0 }}>
                  Legal Entity: CLINIC GROWTH DEPARTEMENT LTD<br />
                  Company No. 17201670<br />
                  Registered in England &amp; Wales<br />
                  Registered Office: 71-75 Shelton Street,<br />
                  Covent Garden, London, WC2H 9JQ,<br />
                  United Kingdom
                </p>
              </div>
              {/* Hours */}
              <div>
                <div className="overline" style={{ marginBottom: 12 }}>{t("co_hours")}</div>
                <p style={{ fontSize: 14, color: "var(--slate-1)", lineHeight: 1.8, margin: 0 }}>
                  {t("co_hours_v1")}<br />
                  {t("co_hours_v2")}<br />
                  {t("co_hours_v3")}
                </p>
              </div>
              {/* Reply */}
              <div>
                <div className="overline" style={{ marginBottom: 12 }}>{t("co_reply")}</div>
                <p style={{ fontSize: 14, color: "var(--slate-1)", lineHeight: 1.8, margin: 0 }}>
                  <strong>{t("co_reply_v_strong")}</strong><br />
                  {t("co_reply_v")}
                </p>
              </div>
              {/* Markets */}
              <div>
                <div className="overline" style={{ marginBottom: 12 }}>{t("co_markets")}</div>
                <p style={{ fontSize: 14, color: "var(--slate-1)", lineHeight: 1.8, margin: 0 }}>
                  <strong>{t("co_markets_sa")}</strong> — {t("co_markets_sa_v")}<br />
                  <strong>{t("co_markets_uae")}</strong> — {t("co_markets_uae_v")}<br />
                  <strong>{t("co_markets_kq")}</strong>
                </p>
              </div>
              {/* Email */}
              <div>
                <div className="overline" style={{ marginBottom: 12 }}>Email</div>
                <a
                  href="mailto:hello@clinic-growth-department.com"
                  style={{ fontSize: 14, color: "var(--navy-1)", wordBreak: "break-word" }}
                >
                  hello@clinic-growth-department.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
