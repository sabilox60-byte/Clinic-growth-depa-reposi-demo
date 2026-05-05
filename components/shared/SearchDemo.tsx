"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";

interface SearchResult {
  name: string;
  url: string;
  desc: string;
  rating: string;
  reviews: string;
  client?: boolean;
}

export default function SearchDemo() {
  const t = useTranslations();
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState("");

  const fullQuery = t("sd_query");
  const isAr = locale === "ar";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const run = async () => {
      setTyped("");
      setPhase(1);
      for (let i = 1; i <= fullQuery.length; i++) {
        await new Promise<void>((r) => {
          const tm = setTimeout(r, 55 + Math.random() * 40);
          timers.push(tm);
        });
        if (cancelled) return;
        setTyped(fullQuery.slice(0, i));
      }
      timers.push(setTimeout(() => !cancelled && setPhase(2), 350));
      timers.push(setTimeout(() => !cancelled && setPhase(3), 3400));
      timers.push(setTimeout(() => !cancelled && setPhase(4), 3900));
    };

    run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, fullQuery]);

  const beforeResults: SearchResult[] = isAr
    ? [
        { name: "عيادة بيلا للتجميل", url: "bellaclinic.sa", desc: "مركز رائد لليزر والحقن. استشارات في نفس اليوم.", rating: "4.6", reviews: "248" },
        { name: "عيادات كابيتال الطبية", url: "capitalmed.com.sa", desc: "وجهة المدينة للطب التجميلي المتقدم منذ 2015.", rating: "4.5", reviews: "412" },
        { name: "مركز جلو للجمال والبشرة", url: "glowbeauty.com", desc: "منشأة حديثة تقدم هايدرافيشل وفيلر ونحت الجسم.", rating: "4.4", reviews: "178" },
      ]
    : [
        { name: "Bella Aesthetic Clinic", url: "bellaclinic.sa", desc: "Premier laser & injectables center in Olaya. Same-day consultations. Board-certified dermatologists.", rating: "4.6", reviews: "248" },
        { name: "Capital Medical Aesthetics", url: "capitalmed.com.sa", desc: "The city's destination for advanced aesthetic medicine since 2015. Five branches across the city.", rating: "4.5", reviews: "412" },
        { name: "Glow Beauty & Skin Center", url: "glowbeauty.com", desc: "Modern facility offering hydrafacials, fillers, body contouring. Located in the city center.", rating: "4.4", reviews: "178" },
      ];

  const afterResults: SearchResult[] = isAr
    ? [
        { name: "عيادتك", url: "yourclinic.sa", desc: "عيادة تجميل راقية. فريق متخصص، نتائج قابلة للقياس. الأعلى تقييماً في مدينتك.", rating: "4.9", reviews: "327", client: true },
        { name: "عيادة بيلا للتجميل", url: "bellaclinic.sa", desc: "مركز رائد لليزر والحقن. استشارات في نفس اليوم.", rating: "4.6", reviews: "248" },
        { name: "عيادات كابيتال الطبية", url: "capitalmed.com.sa", desc: "وجهة المدينة للطب التجميلي المتقدم منذ 2015.", rating: "4.5", reviews: "412" },
      ]
    : [
        { name: "Your Clinic", url: "yourclinic.sa", desc: "Premium aesthetic clinic. Expert team, measurable results. Top-rated in your city for laser & anti-aging.", rating: "4.9", reviews: "327", client: true },
        { name: "Bella Aesthetic Clinic", url: "bellaclinic.sa", desc: "Premier laser & injectables center in Olaya. Same-day consultations.", rating: "4.6", reviews: "248" },
        { name: "Capital Medical Aesthetics", url: "capitalmed.com.sa", desc: "The city's destination for advanced aesthetic medicine since 2015.", rating: "4.5", reviews: "412" },
      ];

  const showBefore = phase === 2;
  const showAfter = phase === 4;
  const showResults = phase >= 2;
  const results = showAfter ? afterResults : beforeResults;

  return (
    <div ref={ref} className="search-demo-wrap">
      <div className="browser-mock">
        <div className="browser-bar">
          <div className="dots">
            <span /><span /><span />
          </div>
          <div className="url">
            <span style={{ color: "var(--slate-2)", marginRight: 6, fontSize: 11 }}>🔒</span>
            google.com/search?q={encodeURIComponent(typed || "")}
          </div>
        </div>

        <div className="browser-body">
          <div className="search-input-row">
            <span className="g">G</span>
            <span className="q">
              {typed}
              {phase === 1 && <span className="caret" />}
            </span>
            <div style={{ marginLeft: "auto", color: "var(--slate-3)", fontSize: 14 }}>🔍</div>
          </div>

          {showResults && (
            <>
              <div className="search-tabs">
                <span className="active">{t("sd_tab_all")}</span>
                <span>{t("sd_tab_maps")}</span>
                <span>{t("sd_tab_images")}</span>
                <span>{t("sd_tab_news")}</span>
                <span style={{ marginLeft: "auto", color: "var(--slate-3)" }}>{t("sd_about")}</span>
              </div>

              {showBefore && <div className="demo-overlay-tag before">{t("demo_before")}</div>}
              {showAfter && <div className="demo-overlay-tag after">{t("demo_after")}</div>}

              <div style={{ opacity: phase === 3 ? 0 : 1, transition: "opacity 320ms var(--ease)" }}>
                {results.map((r, i) => (
                  <div
                    key={i}
                    className={`search-result ${r.client ? "highlight" : showBefore ? "" : "dim"}`}
                  >
                    <div className="meta">
                      <span className="fav" />
                      <span>{r.url}</span>
                      {r.client && (
                        <span className="rank-tag">{t("sd_rank_tag")}</span>
                      )}
                    </div>
                    <h4>{r.name}</h4>
                    <p className="desc">{r.desc}</p>
                    <div style={{ marginTop: 6, fontSize: 12, color: "var(--slate-2)" }}>
                      <span className="rating">★ {r.rating}</span>
                      <span style={{ marginLeft: 6 }}>({r.reviews} {t("sd_reviews")}) · {t("sd_clinic_in")}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div className="demo-progress">
          <span className={phase >= 1 ? "active" : ""} />
          <span className={phase >= 2 ? "active" : ""} />
          <span className={phase >= 4 ? "active" : ""} />
        </div>
        <p className="demo-caption">{t("demo_caption")}</p>
      </div>
    </div>
  );
}
