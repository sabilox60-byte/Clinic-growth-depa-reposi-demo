import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Overline from "@/components/shared/Overline";
import PricingSection from "@/components/sections/PricingSection";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { title: t("sp_overline") };
}

function ServiceHero() {
  const t = useTranslations();
  return (
    <section className="hero" style={{ padding: "120px 0 80px" }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <Overline>{t("sp_overline")}</Overline>
        <h1 className="serif-h1">{t("sp_h1")}</h1>
        <p className="lead">{t("sp_sub")}</p>
        <nav style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
          {[
            ["#search", t("sp_anchor1")],
            ["#trust", t("sp_anchor2")],
            ["#booking", t("sp_anchor3")],
            ["#pricing", t("pr_anchor")],
          ].map(([href, label], i) => (
            <a key={i} href={href} className="btn btn--ghost btn--sm">{label}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}

function DashboardVisual() {
  const t = useTranslations();
  return (
    <div className="svc-visual">
      <div className="dash-card">
        <div className="dash-row">
          <span className="dash-lbl">{t("dash_local")}</span>
          <span className="dash-val" style={{ color: "var(--gold-3)", fontWeight: 600 }}>{t("dash_up")}</span>
        </div>
        <div className="chart">
          <svg viewBox="0 0 280 80" preserveAspectRatio="none">
            <polyline
              points="0,75 40,68 80,62 120,50 160,38 200,24 240,14 280,8"
              fill="none"
              stroke="var(--gold-1)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="0,75 40,68 80,62 120,50 160,38 200,24 240,14 280,8"
              fill="url(#chart-fill)"
              stroke="none"
              opacity="0.12"
            />
            <defs>
              <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--gold-1)" />
                <stop offset="100%" stopColor="var(--gold-1)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="keywords">
          {[
            [t("kw1"), 78, "#3"],
            [t("kw2"), 62, "#4"],
            [t("kw3"), 90, "#1"],
            [t("kw4"), 50, "#5"],
          ].map(([kw, pct, rank], i) => (
            <div key={i} className="kw">
              <span className="term">{kw}</span>
              <div className="bar"><i style={{ width: `${pct}%` }} /></div>
              <span className="rank">{rank}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WaMockVisual() {
  const t = useTranslations();
  return (
    <div className="svc-visual">
      <div className="dash-card">
        <div className="wa-mock">
          <div className="wa-head">
            <div className="wa-av">AH</div>
            <div>
              <div className="wa-who">{t("wa_who")}</div>
              <div className="wa-tag">{t("wa_tag")}</div>
            </div>
          </div>
          <div className="msgs">
            <div className="msg in">مرحبًا، أود الاستفسار عن علاج الليزر</div>
            <div className="msg out">مرحبًا! يسعدنا مساعدتك. هل يمكنك مشاركة رقم هاتفك؟</div>
            <div className="msg in">بالتأكيد، 0501234567</div>
            <div className="msg out">شكرًا. تم تأكيد موعدك ليوم الأحد الساعة 11 صباحًا</div>
          </div>
          <div className="funnel">
            {[
              [t("funnel_landed"), "1,240"],
              [t("funnel_opened"), "387"],
              [t("funnel_qual"), "142"],
              [t("funnel_booked"), "89"],
            ].map(([label, val], i) => (
              <div key={i} className="step">
                <span>{label}</span>
                <span>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TrustVisual() {
  const t = useTranslations();
  return (
    <div className="svc-visual">
      <div className="dash-card" style={{ gap: 16 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 13, color: "var(--navy-1)", borderBottom: "1px solid var(--border-default)", paddingBottom: 10 }}>
          {t("mock_alh")}
          <span style={{ color: "var(--gold-1)", margin: "0 6px" }}>·</span>
          <span style={{ fontSize: 11, color: "var(--slate-2)" }}>{t("mock_treatments")}</span>
        </div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--navy-1)", lineHeight: 1.2 }}>
          Anti-aging<br />refined over<br />twenty years.
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["DR.", "PROF.", "BOARD"].map((b, i) => (
            <span key={i} style={{ fontSize: 10, padding: "3px 8px", border: "1px solid var(--border-strong)", borderRadius: 999, color: "var(--slate-2)", letterSpacing: "0.06em" }}>{b}</span>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, flex: 1 }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} style={{ background: `linear-gradient(135deg, ${i % 2 ? "#2a3f4e" : "#3d5060"}, ${i % 2 ? "#0a1f2e" : "#142a3a"})`, borderRadius: 3 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ServiceDetail({
  id,
  kicker,
  heading,
  sub,
  paras,
  bullets,
  ctaKey,
  ctaMsg,
  visual,
  reverse = false,
  tiers,
}: {
  id: string;
  kicker: string;
  heading: string;
  sub: string;
  paras: string[];
  bullets: string[];
  ctaKey: string;
  ctaMsg: string;
  visual: React.ReactNode;
  reverse?: boolean;
  tiers: string[];
}) {
  return (
    <div id={id} className={`svc-detail${reverse ? " reverse" : ""}`}>
      <div className="text">
        <div className="overline" style={{ marginBottom: 10 }}>{kicker}</div>
        <h2>{heading}</h2>
        <p className="sub">{sub}</p>
        {paras.map((p, i) => <p key={i}>{p}</p>)}
        <div className="tiers">
          {tiers.map((tier, i) => (
            <span key={i} className={`tier${i === 0 ? " active" : ""}`}>{tier}</span>
          ))}
        </div>
        <div className="included">
          <div className="lbl">What&apos;s included</div>
          <ul>
            {bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        </div>
        <a
          href={whatsappUrl(ctaMsg)}
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary"
        >
          {ctaKey}
        </a>
      </div>
      <div>{visual}</div>
    </div>
  );
}

function FaqSection() {
  const t = useTranslations();
  const faqs = [
    [t("faq1_q"), t("faq1_a")],
    [t("faq2_q"), t("faq2_a")],
    [t("faq3_q"), t("faq3_a")],
    [t("faq4_q"), t("faq4_a")],
    [t("faq5_q"), t("faq5_a")],
    [t("faq6_q"), t("faq6_a")],
    [t("faq7_q"), t("faq7_a")],
    [t("faq8_q"), t("faq8_a")],
  ];
  return (
    <section className="section section--alt">
      <div className="container">
        <Overline>{t("faq_overline")}</Overline>
        <h2 className="serif-h2">{t("faq_h2")}</h2>
        <FaqList faqs={faqs} />
      </div>
    </section>
  );
}

function ServicesBody() {
  const t = useTranslations();
  return (
    <section className="section">
      <div className="container">
        <ServiceDetail
          id="search"
          kicker={t("sp1_kicker")}
          heading={t("sp1_h")}
          sub={t("sp1_sub")}
          paras={[t("sp1_p1"), t("sp1_p2"), t("sp1_p3")]}
          bullets={[t("sp1_l1"), t("sp1_l2"), t("sp1_l3"), t("sp1_l4"), t("sp1_l5")]}
          ctaKey={t("sp1_cta")}
          ctaMsg={WHATSAPP_MESSAGES.discussSprint}
          tiers={[t("sp_tier_sprint"), t("sp_tier_growth"), t("sp_tier_partner")]}
          visual={<DashboardVisual />}
        />
        <ServiceDetail
          id="trust"
          kicker={t("sp2_kicker")}
          heading={t("sp2_h")}
          sub={t("sp2_sub")}
          paras={[t("sp2_p1"), t("sp2_p2"), t("sp2_p3")]}
          bullets={[t("sp2_l1"), t("sp2_l2"), t("sp2_l3"), t("sp2_l4"), t("sp2_l5")]}
          ctaKey={t("sp2_cta")}
          ctaMsg={WHATSAPP_MESSAGES.discussGrowth}
          tiers={[t("sp_tier_sprint"), t("sp_tier_growth"), t("sp_tier_partner")]}
          visual={<TrustVisual />}
          reverse
        />
        <ServiceDetail
          id="booking"
          kicker={t("sp3_kicker")}
          heading={t("sp3_h")}
          sub={t("sp3_sub")}
          paras={[t("sp3_p1"), t("sp3_p2"), t("sp3_p3")]}
          bullets={[t("sp3_l1"), t("sp3_l2"), t("sp3_l3"), t("sp3_l4")]}
          ctaKey={t("sp3_cta")}
          ctaMsg={WHATSAPP_MESSAGES.discussGrowth}
          tiers={[t("sp_tier_growth"), t("sp_tier_partner")]}
          visual={<WaMockVisual />}
        />
      </div>
    </section>
  );
}

// Client FAQ accordion
import FaqList from "@/components/shared/FaqList";

export default function ServicesPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main className="page-enter">
        <ServiceHero />
        <ServicesBody />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
