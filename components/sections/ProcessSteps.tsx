"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

export default function ProcessSteps() {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.querySelectorAll<HTMLElement>(".process4-step").forEach((s) => s.classList.add("drawn"));
      return;
    }

    const steps = Array.from(el.querySelectorAll<HTMLElement>(".process4-step"));
    let triggered = false;

    const obs = new IntersectionObserver(
      (entries) => {
        if (triggered) return;
        entries.forEach((e) => {
          if (e.isIntersecting) {
            triggered = true;
            obs.disconnect();
            steps.forEach((step, i) => {
              setTimeout(() => step.classList.add("drawn"), i * 180);
            });
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const steps = [
    { num: t("proc1_num"), title: t("proc1_t"), body: t("proc1_p") },
    { num: t("proc2_num"), title: t("proc2_t"), body: t("proc2_p") },
    { num: t("proc3_num"), title: t("proc3_t"), body: t("proc3_p") },
    { num: t("proc4_num"), title: t("proc4_t"), body: t("proc4_p") },
  ];

  return (
    <div ref={ref} className="process4">
      {steps.map((s, i) => (
        <div key={i} className="process4-step">
          <div className="step-num">{s.num}</div>
          <h4>{s.title}</h4>
          <p>{s.body}</p>
          <div className="draw-line" />
        </div>
      ))}
    </div>
  );
}
