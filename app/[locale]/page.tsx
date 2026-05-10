import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import StaggerText from "@/components/shared/StaggerText";
import Overline from "@/components/shared/Overline";
import SearchDemo from "@/components/shared/SearchDemo";
import ProcessSteps from "@/components/sections/ProcessSteps";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    title: t("home_meta"),
  };
}

function HeroSection() {
  const t = useTranslations();
  return (
    <section className="hero hero-with-image">
      <div className="hero-bg-image" />
      <div className="hero-bg-veil" />
      <div className="hero-pattern" />
      <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: 780 }}>
        <div className="hero-meta">
          <span className="gold-rule" />
          <span>{t("home_meta")}</span>
        </div>
        <h1 className="serif-h1">
          <StaggerText text={t("home_h1")} baseDelay={80} perWord={80} />
        </h1>
        <p className="hero-italic">{t("home_sub")}</p>
        <div className="hero-stat-strip">
          <span>{t("pillar_search")}</span>
          <span className="sep" />
          <span>{t("pillar_trust")}</span>
          <span className="sep" />
          <span>{t("pillar_booking")}</span>
        </div>
        <div className="btn-row">
          <a
            href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
            target="_blank"
            rel="noreferrer"
            className="btn btn--primary btn--lg"
          >
            {t("cta_book_wa")}
          </a>
          <a href="#services" className="btn btn--ghost btn--lg">
            {t("cta_how_we_work")}
          </a>
        </div>
      </div>
    </section>
  );
}

function DemoSection() {
  const t = useTranslations();
  return (
    <section className="section section--navy">
      <div className="container">
        <Overline>{t("demo_overline")}</Overline>
        <h2 className="serif-h2">{t("demo_h2")}</h2>
        <p className="lead">{t("demo_lead")}</p>
        <SearchDemo />
      </div>
    </section>
  );
}

function ServicesSection() {
  const t = useTranslations();
  const services = [
    {
      label: t("svc1_label"),
      title: t("svc1_title"),
      sub: t("svc1_sub"),
      bullets: [t("svc1_b1"), t("svc1_b2"), t("svc1_b3")],
      href: "/services#search",
      image: "/images/service-search.jpg",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
      ),
    },
    {
      label: t("svc2_label"),
      title: t("svc2_title"),
      sub: t("svc2_sub"),
      bullets: [t("svc2_b1"), t("svc2_b2"), t("svc2_b3")],
      href: "/services#trust",
      image: "/images/service-trust.jpg",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      label: t("svc3_label"),
      title: t("svc3_title"),
      sub: t("svc3_sub"),
      bullets: [t("svc3_b1"), t("svc3_b2"), t("svc3_b3")],
      href: "/services#booking",
      image: "/images/service-booking.jpg",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <Overline>{t("svc_overline")}</Overline>
        <h2 className="serif-h2">{t("svc_h2")}</h2>
        <p className="lead">{t("svc_lead")}</p>
        <div className="svc3-grid">
          {services.map((s, i) => (
            <div key={i} className="svc3-card" style={{ overflow: "hidden", padding: 0, display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16 / 10",
                  backgroundImage: `url(${s.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderBottom: "1px solid rgba(184,147,90,0.18)",
                }}
                aria-hidden
              />
              <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                <div className="icon-wrap">{s.icon}</div>
                <div className="overline" style={{ margin: 0 }}>{s.label}</div>
                <h3>{s.title}</h3>
                <p className="one-line">{s.sub}</p>
                <ul>
                  {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
                <a href={s.href} className="learn" style={{ marginTop: "auto" }}>{t("cta_learn_more")}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InsideSystemsSection() {
  return (
    <section className="section inside-systems">
      <div className="container">
        <div className="overline" style={{ margin: "0 0 20px" }}>Behind every promise</div>
        <h2 className="serif-h2" style={{ maxWidth: "16em" }}>
          Three systems.{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>Twelve operating disciplines.</em>
        </h2>
        <p className="lead">
          What you actually get when we work together — beyond the headlines, the operating
          layers that compound month over month.
        </p>

        <div className="systems-accordion">
          <details className="system-item" open>
            <summary>
              <span className="system-num">01</span>
              <span className="system-title">Search Visibility</span>
              <span className="system-toggle">+</span>
            </summary>
            <div className="system-disciplines">
              <div className="discipline">
                <span className="dnum">01</span>
                <h4>Local SEO Foundation</h4>
                <p>Schema markup, Google Business Profile complete optimization, citations across GCC directories, NAP consistency.</p>
              </div>
              <div className="discipline">
                <span className="dnum">02</span>
                <h4>Strategic Content Architecture</h4>
                <p>12-month editorial calendar based on actual search intent in your city. Cornerstone pieces that rank and educate. Not random blogging.</p>
              </div>
              <div className="discipline">
                <span className="dnum">03</span>
                <h4>Competitive Intelligence <span className="tier-tag">Growth+</span></h4>
                <p>Monthly reports on what your top 3–5 competitors are doing — content, ads, pricing changes, positioning shifts. You stop guessing.</p>
              </div>
              <div className="discipline">
                <span className="dnum">04</span>
                <h4>Reviews Acquisition System</h4>
                <p>Post-treatment WhatsApp automation requesting reviews. Bilingual response templates. Reputation compounds without manual work.</p>
              </div>
            </div>
          </details>

          <details className="system-item">
            <summary>
              <span className="system-num">02</span>
              <span className="system-title">Digital Trust + Social Strategy</span>
              <span className="system-toggle">+</span>
            </summary>
            <div className="system-disciplines">
              <div className="discipline">
                <span className="dnum">01</span>
                <h4>Premium Website Infrastructure</h4>
                <p>Custom-built (no templates), bilingual EN+AR with RTL, fast-loading, conversion-architected. The digital home that matches your physical clinic.</p>
              </div>
              <div className="discipline">
                <span className="dnum">02</span>
                <h4>Strategic Content Production</h4>
                <p>16–20 posts per month, planned around market trends, seasonal patterns, and patient questions. Reel scripts ready-to-shoot. Captions in EN+AR. Never random posting.</p>
              </div>
              <div className="discipline">
                <span className="dnum">03</span>
                <h4>Brand Consistency Systems</h4>
                <p>Visual identity guidelines, photography direction, tone of voice document. Every touchpoint feels unmistakably yours.</p>
              </div>
              <div className="discipline">
                <span className="dnum">04</span>
                <h4>Reputation Management <span className="tier-tag">Growth+</span></h4>
                <p>Active reviews monitoring across Google, social platforms, and GCC-specific sites. Crisis response protocol. Negative reviews get answered within 4 hours.</p>
              </div>
            </div>
          </details>

          <details className="system-item">
            <summary>
              <span className="system-num">03</span>
              <span className="system-title">Booking Growth + Retention</span>
              <span className="system-toggle">+</span>
            </summary>
            <div className="system-disciplines">
              <div className="discipline">
                <span className="dnum">01</span>
                <h4>WhatsApp-First Booking Funnel</h4>
                <p>Smart deep links, prefilled messages, department-specific routing. Reduces friction from interest to booking — measurably.</p>
              </div>
              <div className="discipline">
                <span className="dnum">02</span>
                <h4>Lead Nurture Automation</h4>
                <p>24h, 3-day, 7-day, 14-day sequences for prospects who don&apos;t book immediately. Bilingual. AI-assisted personalization.</p>
              </div>
              <div className="discipline">
                <span className="dnum">03</span>
                <h4>Patient Journey Tracking</h4>
                <p>Funnel analytics from first touch to post-treatment review. You see exactly where bookings come from and where they leak.</p>
              </div>
              <div className="discipline">
                <span className="dnum">04</span>
                <h4>Loyalty + Referral Systems <span className="tier-tag">Domination</span></h4>
                <p>Patient retention programs, referral incentives, VIP tiers. Existing patients become your strongest growth engine.</p>
              </div>
            </div>
          </details>
        </div>

        <p className="systems-footer">
          Sprint includes the foundation of each system. Growth activates the strategic layers. Domination unlocks the retention engine.
        </p>
      </div>
    </section>
  );
}

function WhySection() {
  const t = useTranslations();
  return (
    <section className="section section--navy">
      <div className="container">
        <Overline>{t("why_overline")}</Overline>
        <h2 className="serif-h2">{t("why_h2")}</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="overline" style={{ margin: "0 0 16px" }}>{t("why1_kicker")}</div>
            <h3>{t("why1_h")}</h3>
            <p>{t("why1_p")}</p>
          </div>
          <div className="why-card">
            <div className="overline" style={{ margin: "0 0 16px" }}>{t("why2_kicker")}</div>
            <h3>{t("why2_h")}</h3>
            <p>{t("why2_p")}</p>
          </div>
          <div className="why-card highlight">
            <div className="overline" style={{ margin: "0 0 16px" }}>{t("why3_kicker")}</div>
            <div className="why-pulse">20%</div>
            <h3>{t("why3_h")}</h3>
            <p>{t("why3_p")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  const t = useTranslations();
  return (
    <section className="section">
      <div className="container">
        <Overline>{t("proof_overline")}</Overline>
        <h2 className="serif-h2">{t("proof_h2")}</h2>
        <p className="lead">
          <strong>{t("proof_lead_strong")}</strong>
          {t("proof_lead_post")}
        </p>
        <figure
          style={{
            margin: "40px 0 0",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 24px 64px -16px rgba(10,31,46,0.18), 0 0 0 1px rgba(184,147,90,0.18)",
            position: "relative",
          }}
        >
          <img
            src="/images/case-transformation.jpg"
            alt="Methodology in practice — the careful uncovering of the institution beneath every dated digital presence"
            loading="lazy"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
          <figcaption
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              right: 16,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "var(--font-display, serif)",
              fontStyle: "italic",
              fontSize: 13,
              color: "rgba(248,246,240,0.92)",
              textShadow: "0 1px 4px rgba(10,31,46,0.6)",
              letterSpacing: "0.04em",
              pointerEvents: "none",
            }}
          >
            <span>{t("proof_before")}</span>
            <span>{t("proof_after")}</span>
          </figcaption>
        </figure>
        <p style={{ marginTop: 32, fontSize: 14, color: "var(--slate-2)" }}>
          {t("proof_summary")} · <em style={{ fontFamily: "var(--font-display)", fontStyle: "italic" }}>{t("proof_currently")}</em>
        </p>
      </div>
    </section>
  );
}

function ProcessSection() {
  const t = useTranslations();
  return (
    <section className="section section--navy">
      <div className="container">
        <Overline>{t("proc_overline")}</Overline>
        <h2 className="serif-h2">{t("proc_h2")}</h2>
        <p className="lead">{t("proc_lead")}</p>
        <ProcessSteps />
      </div>
    </section>
  );
}

function CtaSection() {
  const t = useTranslations();
  return (
    <section className="final-cta">
      <div className="container">
        <Overline>{t("cta_overline")}</Overline>
        <h2>{t("cta_h2")}</h2>
        <p>{t("cta_p")}</p>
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

function OrchestrationStrip() {
  return (
    <section
      aria-hidden
      style={{
        position: "relative",
        width: "100%",
        height: "clamp(180px, 24vw, 280px)",
        backgroundImage: "url(/images/orchestration-layer.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderTop: "1px solid rgba(184,147,90,0.18)",
        borderBottom: "1px solid rgba(184,147,90,0.18)",
      }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main className="page-enter">
        <HeroSection />
        <DemoSection />
        <ServicesSection />
        <InsideSystemsSection />
        <OrchestrationStrip />
        <WhySection />
        <ProofSection />
        <ProcessSection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
