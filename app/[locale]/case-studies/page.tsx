import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Overline from "@/components/shared/Overline";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { title: t("cs_overline") };
}

function CaseHero() {
  const t = useTranslations();
  return (
    <section className="hero" style={{ padding: "120px 0 80px" }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <Overline>{t("cs_overline")}</Overline>
        <h1 className="serif-h1">
          {t("cs_h1_pre")}
          <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>{t("cs_h1_em")}</em>
        </h1>
        <p className="lead">{t("cs_sub")}</p>
      </div>
    </section>
  );
}

function FeaturedCase() {
  const t = useTranslations();
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="case-feature">
          <div className="img-side" style={{ position: "relative", minHeight: 420 }}>
            <div className="case-label">{t("cs_featured")}</div>
            <div style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg, rgba(20,42,58,0.9) 0%, rgba(10,31,46,0.97) 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              gap: 20,
            }}>
              {/* Mock site preview */}
              <div style={{
                background: "var(--cream-1)",
                borderRadius: 6,
                width: "100%",
                maxWidth: 340,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-default)", paddingBottom: 10 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 13, color: "var(--navy-1)" }}>
                    {t("cs_name")} <span style={{ color: "var(--gold-1)" }}>·</span>
                  </span>
                  <span style={{ fontSize: 10, color: "var(--gold-3)", border: "1px solid var(--gold-1)", padding: "2px 8px", borderRadius: 999, letterSpacing: "0.08em" }}>
                    {t("cs_book_consult")}
                  </span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--navy-1)", lineHeight: 1.2 }}>
                  {t("cs_clinic_hero_h")}
                </div>
                <div style={{ fontSize: 10, color: "var(--slate-2)", letterSpacing: "0.06em" }}>
                  {t("cs_clinic_hero_sub")}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 6 }}>
                  <div style={{ background: "linear-gradient(135deg, #2a3f4e, #0a1f2e)", aspectRatio: "4/3", borderRadius: 3 }} />
                  <div style={{ background: "linear-gradient(135deg, #3d5060, #142a3a)", aspectRatio: "4/3", borderRadius: 3 }} />
                </div>
              </div>
            </div>
          </div>
          <div className="text-side">
            <div className="case-meta">{t("cs_meta")}</div>
            <h3>{t("cs_name")}</h3>
            <p className="case-tag">{t("cs_tag")}</p>
            <div className="chips" style={{ marginTop: 4 }}>
              <span className="chip gold">{t("cs_chip1")}</span>
              <span className="chip gold">{t("cs_chip2")}</span>
              <span className="chip gold">{t("cs_chip3")}</span>
            </div>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid var(--border-default)", paddingTop: 28 }}>
              {[
                ["Before", "Outdated template website — minimal content, no Arabic, no booking flow"],
                ["After", "Premium bilingual site — doctor profiles, SEO foundation, WhatsApp booking system"],
                ["Timeline", "45-day build · 90-day optimization phase"],
                ["Results", "Search visibility established · Booking flow live · Monthly reporting active"],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", gap: 16, fontSize: 13 }}>
                  <span style={{ minWidth: 64, color: "var(--slate-3)", textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, fontWeight: 500, paddingTop: 2 }}>{label}</span>
                  <span style={{ color: "var(--slate-1)", lineHeight: 1.5 }}>{value}</span>
                </div>
              ))}
            </div>
            <div className="case-arrow" style={{ marginTop: 24 }}>
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                {t("cta_book_audit")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ForthcomingSection() {
  const t = useTranslations();
  const forthcoming = [
    { city: t("cs_city_riyadh"), tag: t("cs_q2_eng") },
    { city: t("cs_city_dubai"), tag: t("cs_audit_prog") },
    { city: t("cs_city_jeddah"), tag: t("cs_audit_prog") },
  ];
  return (
    <section className="section">
      <div className="container">
        <p style={{ fontSize: 17, color: "var(--slate-2)", fontFamily: "var(--font-display)", fontStyle: "italic", marginBottom: 40 }}>
          {t("cs_more")}
        </p>
        <div className="forthcoming-grid">
          {forthcoming.map((f, i) => (
            <div key={i} className="forthcoming-card">
              <span className="fc-city">{f.city}</span>
              <span className="fc-tag">{t("cs_forth")} · {f.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  const t = useTranslations();
  return (
    <section className="final-cta">
      <div className="container">
        <h2>{t("cs_cta_h")}</h2>
        <p>{t("cs_cta_p")}</p>
        <a
          href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary btn--lg pulse-btn"
        >
          {t("cta_book_audit")}
        </a>
        <div className="availability">
          <span className="dot" />
          {t("availability")}
        </div>
      </div>
    </section>
  );
}

export default function CaseStudiesPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main className="page-enter">
        <CaseHero />
        <FeaturedCase />
        <ForthcomingSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
