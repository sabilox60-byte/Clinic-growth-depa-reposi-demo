import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Overline from "@/components/shared/Overline";
import ProcessSteps from "@/components/sections/ProcessSteps";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { title: t("ab_overline") };
}

function AboutHero() {
  const t = useTranslations();
  return (
    <section className="hero" style={{ padding: "120px 0 80px" }}>
      <div className="container" style={{ maxWidth: 820 }}>
        <Overline>{t("ab_overline")}</Overline>
        <h1 className="serif-h1">
          {t("ab_h1_pre")}
          <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>{t("ab_h1_em")}</em>
        </h1>
        <p className="lead">{t("ab_sub")}</p>
      </div>
    </section>
  );
}

function WhoWeAreSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <Overline>Who we are</Overline>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.05fr) minmax(0, 0.95fr)",
            gap: 56,
            alignItems: "center",
          }}
          className="who-we-are-grid"
        >
          <div>
            <h2 className="serif-h2">
              A focused growth function built{" "}
              <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>specifically for premium GCC aesthetic + dental clinics.</em>
            </h2>
            <p className="lead" style={{ fontSize: 16, marginBottom: 20 }}>
              Clinic Growth Department is not an agency. We are an embedded growth function
              that operates inside your clinic for the period we work together — strategy,
              orchestration, execution, attribution — and leaves systems your team can run.
              We work exclusively with founder-led aesthetic and dental clinics in the GCC.
            </p>
            <p className="lead" style={{ fontSize: 16, marginBottom: 32 }}>
              Senior strategic thinking. AI-orchestrated production. SFDA + PDPL compliance posture
              at every quality gate. Small by design. Eight founder-led clinics per year. By selection.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                ["Focus", "Aesthetic + dental clinics in the GCC — exclusively"],
                ["Selection", "Eight founder-led clinics per year"],
                ["Languages", "English · Arabic · French"],
                ["Markets", "Saudi Arabia · UAE · Kuwait · Qatar"],
                ["Compliance", "SFDA · PDPL · Maaroof · SAMA-aware by architecture"],
                ["Legal", "CLINIC GROWTH DEPARTEMENT LTD · Co. 17201670 · England & Wales"],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", gap: 16, fontSize: 14, borderTop: "1px solid var(--border-subtle)", paddingTop: 10 }}>
                  <span style={{ color: "var(--slate-3)", letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 11, fontWeight: 500, minWidth: 110 }}>{label}</span>
                  <span style={{ color: "var(--navy-1)" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 24px 64px -16px rgba(10,31,46,0.22), 0 0 0 1px rgba(184,147,90,0.18)",
            }}
          >
            <img
              src="/images/about-operator.jpg"
              alt="An operator's morning — premium minimal workspace, AI-orchestrated dashboards, the considered preparation of a growth department"
              loading="lazy"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FounderSection() {
  const t = useTranslations();
  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.1fr)",
            gap: 56,
            alignItems: "center",
          }}
          className="founder-grid"
        >
          <div
            style={{
              borderRadius: 16,
              overflow: "hidden",
              boxShadow: "0 24px 64px -16px rgba(10,31,46,0.22), 0 0 0 1px rgba(184,147,90,0.18)",
              aspectRatio: "3 / 4",
              backgroundImage: "url(/images/founder-silhouette.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            role="img"
            aria-label="The founder — a private moment of decision before a meeting, looking out across Riyadh at golden hour"
          />
          <div>
            <Overline>{t("ab_founder_overline")}</Overline>
            <h2 className="serif-h2" style={{ marginTop: 6 }}>
              {t("ab_founder_name")}
              <span style={{ color: "var(--slate-2)", fontStyle: "italic", fontSize: "0.72em", marginLeft: 8 }}>{t("ab_founder_role")}</span>
            </h2>
            <p className="lead" style={{ fontSize: 16, marginTop: 18, marginBottom: 16 }}>{t("ab_founder_p1")}</p>
            <p className="lead" style={{ fontSize: 16, marginBottom: 28 }}>{t("ab_founder_p2")}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                [t("ab_based"), t("ab_based_v")],
                [t("ab_langs"), t("ab_langs_v")],
                [t("ab_speaks"), t("ab_speaks_v")],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", gap: 16, fontSize: 14, borderTop: "1px solid var(--border-subtle)", paddingTop: 10 }}>
                  <span style={{ color: "var(--slate-3)", letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 11, fontWeight: 500, minWidth: 110 }}>{label}</span>
                  <span style={{ color: "var(--navy-1)" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowWeDeliverSection() {
  return (
    <section className="section section--alt how-we-deliver">
      <div className="container">
        <div className="overline" style={{ margin: "0 0 20px" }}>How we deliver</div>
        <h2 className="serif-h2" style={{ maxWidth: "14em" }}>
          <em style={{ fontStyle: "italic", color: "var(--gold-3)" }}>Small by design.</em>{" "}
          Powered by AI. Run by humans.
        </h2>
        <p className="lead">
          We don&apos;t pretend to be a 50-person agency. We don&apos;t need to be. The work is done by a
          focused team using AI-powered systems for production, with senior human judgment at every
          quality gate.
        </p>

        <div className="stack-diagram">
          <div className="stack-layer stack-layer--client">
            <div className="layer-label">Your clinic</div>
            <div className="layer-desc">Outcome owner</div>
          </div>

          <div className="stack-arrow">↑</div>

          <div className="stack-layer stack-layer--cgd">
            <div className="layer-label">CGD Operating Layer</div>
            <div className="layer-list">
              <span>Strategy</span><span>·</span>
              <span>Quality Control</span><span>·</span>
              <span>Founder Direction</span>
            </div>
          </div>

          <div className="stack-arrow">↑</div>

          <div className="stack-layer">
            <div className="layer-label">AI-Powered Production</div>
            <div className="layer-list">
              <span>Content generation</span><span>·</span>
              <span>Analytics dashboards</span><span>·</span>
              <span>Automation workflows</span>
            </div>
          </div>

          <div className="stack-arrow">↑</div>

          <div className="stack-layer">
            <div className="layer-label">Human Specialist Network</div>
            <div className="layer-list">
              <span>Bilingual writers</span><span>·</span>
              <span>SEO operators</span><span>·</span>
              <span>Designers + developers</span>
            </div>
          </div>
        </div>

        <p className="stack-caption">
          Built for speed. Run by humans + AI. Quality-controlled by us, every time.
        </p>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="section section--navy team-section">
      <div className="container">
        <div className="overline" style={{ margin: "0 0 20px", color: "var(--gold-2)" }}>Our team</div>
        <h2 className="serif-h2" style={{ color: "var(--cream-1)", maxWidth: "14em" }}>
          Five roles. Senior attention.{" "}
          <em style={{ fontStyle: "italic", color: "var(--gold-2)" }}>No account managers.</em>
        </h2>

        <div className="team-grid">
          <article className="team-role">
            <div className="role-num">01</div>
            <h3>Strategy &amp; Execution Lead</h3>
            <p className="role-meta">Founder · Operator · GCC-focus</p>
            <p>AI-orchestrated growth stack architect (n8n + Claude + Codex + Gemini). Direct involvement in every clinic engagement — no hand-off to junior staff.</p>
          </article>

          <article className="team-role">
            <div className="role-num">02</div>
            <h3>Search Specialist</h3>
            <p className="role-meta">GCC-based · Saudi &amp; UAE markets</p>
            <p>Local SEO operator focused on Saudi and UAE search behavior specifically. Bilingual keyword strategy + technical SEO execution.</p>
          </article>

          <article className="team-role">
            <div className="role-num">03</div>
            <h3>Content &amp; Social Strategist</h3>
            <p className="role-meta">Bilingual EN+AR · clinic-specialty</p>
            <p>Editorial-quality content production. Reel scripts, captions, blog posts. Understands aesthetic clinic voice — medical credibility without coldness.</p>
          </article>

          <article className="team-role">
            <div className="role-num">04</div>
            <h3>Conversion &amp; Analytics</h3>
            <p className="role-meta">Performance-driven</p>
            <p>Funnel architecture, A/B testing, dashboards. Where bookings leak gets fixed. Where bookings convert gets amplified. Numbers-first decision making.</p>
          </article>

          <article className="team-role">
            <div className="role-num">05</div>
            <h3>Creative Production Network</h3>
            <p className="role-meta">Curated · Riyadh · Jeddah · Khobar · Dubai</p>
            <p>Vetted photographers, videographers, and Maaroof-licensed micro-influencers activated per project need. We don&apos;t carry overhead — we activate the right specialist for the right brief.</p>
          </article>
        </div>

        <p className="team-footer">
          Small by design. Each clinic gets senior attention, not account managers.
        </p>
      </div>
    </section>
  );
}

function WhySection() {
  const t = useTranslations();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <Overline>{t("ab_why_overline")}</Overline>
        <h2 className="serif-h2">{t("ab_why_h")}</h2>
        {[t("ab_why_p1"), t("ab_why_p2"), t("ab_why_p3"), t("ab_why_p4")].map((p, i) => (
          <p key={i} style={{ fontSize: 16, lineHeight: 1.7, color: "var(--slate-1)", marginBottom: 20 }}>{p}</p>
        ))}
      </div>
    </section>
  );
}

function MethodologySection() {
  const t = useTranslations();
  const steps = [
    { h: t("ab_s1_h"), p: [t("ab_s1_p1"), t("ab_s1_p2")] },
    { h: t("ab_s2_h"), p: [t("ab_s2_p1"), t("ab_s2_p2")] },
    { h: t("ab_s3_h"), p: [t("ab_s3_p1"), t("ab_s3_p2")] },
    { h: t("ab_s4_h"), p: [t("ab_s4_p1"), t("ab_s4_p2")] },
  ];
  return (
    <section className="section section--navy">
      <div className="container">
        <h2 className="serif-h2">{t("ab_method_h")}</h2>
        <p className="lead">{t("ab_method_lead")}</p>
        <figure
          style={{
            margin: "32px 0 40px",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 24px 64px -16px rgba(0,0,0,0.4), 0 0 0 1px rgba(184,147,90,0.22)",
          }}
        >
          <img
            src="/images/methodology-4steps.jpg"
            alt="The four engines of premium clinic growth — Audit (I), Strategy (II), Build (III), Optimize (IV) — visualised as an artisan's workshop"
            loading="lazy"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </figure>
        <ProcessSteps />
        <div className="method-steps">
          {steps.map((s, i) => (
            <div key={i} className="method-step">
              <h3 className="method-step-h">{s.h}</h3>
              <div>
                {s.p.map((para, j) => (
                  <p key={j} style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(248,246,240,0.72)", marginBottom: j < s.p.length - 1 ? 16 : 0 }}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrinciplesSection() {
  const t = useTranslations();
  const principles = [t("ab_p1"), t("ab_p2"), t("ab_p3"), t("ab_p4")];
  return (
    <section className="section section--alt">
      <div className="container">
        <Overline>{t("ab_principles_overline")}</Overline>
        <h2 className="serif-h2">{t("ab_principles_h")}</h2>
        <div className="principles">
          {principles.map((p, i) => (
            <div key={i} className="principle">
              <div className="num">0{i + 1}</div>
              <h4>{p}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CurrentlySection() {
  const t = useTranslations();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <Overline>{t("ab_currently")}</Overline>
        <h2 className="serif-h2">{t("ab_currently_h")}</h2>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--slate-1)" }}>
          <strong>{t("ab_first_strong")}</strong>
          {t("ab_first_p")}
        </p>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--slate-1)", marginTop: 16 }}>{t("ab_more")}</p>
      </div>
    </section>
  );
}

function CtaSection() {
  const t = useTranslations();
  return (
    <section className="final-cta">
      <div className="container">
        <h2>{t("ab_curious_h")}</h2>
        <p>{t("ab_curious_p")}</p>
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

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main className="page-enter">
        <AboutHero />
        <WhoWeAreSection />
        <FounderSection />
        <HowWeDeliverSection />
        <TeamSection />
        <WhySection />
        <MethodologySection />
        <PrinciplesSection />
        <CurrentlySection />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
