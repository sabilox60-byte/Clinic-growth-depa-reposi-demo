"use client";

import { useTranslations } from "next-intl";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function PricingSection() {
  const t = useTranslations();

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <div className="pricing-header">
          <div className="overline">{t("pr_overline")}</div>
          <h2>
            {t("pr_h_pre")}
            <em>{t("pr_h_em")}</em>
          </h2>
          <p className="lead">{t("pr_lead")}</p>
        </div>

        <div className="tier-grid">
          {/* Sprint */}
          <div className="tier-card">
            <div className="tier-meta">{t("pr_t1_meta")}</div>
            <div className="tier-name">{t("pr_t1_name")}</div>
            <div className="tier-tag">{t("pr_t1_tag")}</div>
            <div className="tier-price-block">
              <div className="tier-price-label">{t("pr_starting")}</div>
              <div className="tier-price-row">
                <div className="tier-price-num">{t("pr_t1_price")}</div>
                <div className="tier-price-suffix">{t("pr_one_time")}</div>
              </div>
            </div>
            <ul className="tier-list">
              {[
                t("pr_t1_l1"), t("pr_t1_l2"), t("pr_t1_l3"),
                t("pr_t1_l4"), t("pr_t1_l5"), t("pr_t1_l6"), t("pr_t1_l7"),
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <div className="tier-metabox">
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_timeline")}</span>
                <span className="mb-val">{t("pr_t1_time")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_commitment")}</span>
                <span className="mb-val">{t("pr_t1_commit")}</span>
              </div>
            </div>
            <div className="tier-cta">
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.discussSprint)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {t("pr_t1_cta")}
              </a>
            </div>
            <p className="tier-best">{t("pr_t1_best")}</p>
          </div>

          {/* Growth — featured */}
          <div className="tier-card featured">
            <div className="tier-badge">{t("pr_most_chosen")}</div>
            <div className="tier-meta">{t("pr_t2_meta")}</div>
            <div className="tier-name">{t("pr_t2_name")}</div>
            <div className="tier-tag">{t("pr_t2_tag")}</div>
            <div className="tier-price-block">
              <div className="tier-price-label">{t("pr_starting")}</div>
              <div className="tier-price-row">
                <div className="tier-price-num">{t("pr_t2_price")}</div>
                <div className="tier-price-suffix">{t("pr_plus_retainer")}</div>
              </div>
            </div>
            <ul className="tier-list">
              {[
                t("pr_t2_l1"), t("pr_t2_l2"), t("pr_t2_l3"), t("pr_t2_l4"),
                t("pr_t2_l5"), t("pr_t2_l6"), t("pr_t2_l7"), t("pr_t2_l8"),
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <div className="tier-metabox">
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_timeline")}</span>
                <span className="mb-val">{t("pr_t2_time")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_retainer")}</span>
                <span className="mb-val">{t("pr_t2_retainer")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_commitment")}</span>
                <span className="mb-val">{t("pr_t2_commit")}</span>
              </div>
            </div>
            <div className="tier-cta">
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.discussGrowth)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary pulse-btn"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {t("pr_t2_cta")}
              </a>
            </div>
            <p className="tier-best">{t("pr_t2_best")}</p>
          </div>

          {/* Domination */}
          <div className="tier-card">
            <div className="tier-meta">{t("pr_t3_meta")}</div>
            <div className="tier-name">{t("pr_t3_name")}</div>
            <div className="tier-tag">{t("pr_t3_tag")}</div>
            <div className="tier-price-block">
              <div className="tier-price-label">{t("pr_starting")}</div>
              <div className="tier-price-row">
                <div className="tier-price-num">{t("pr_t3_price")}</div>
                <div className="tier-price-suffix">{t("pr_plus_retainer")}</div>
              </div>
            </div>
            <ul className="tier-list">
              {[
                t("pr_t3_l1"), t("pr_t3_l2"), t("pr_t3_l3"), t("pr_t3_l4"),
                t("pr_t3_l5"), t("pr_t3_l6"), t("pr_t3_l7"), t("pr_t3_l8"), t("pr_t3_l9"),
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <div className="tier-metabox">
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_timeline")}</span>
                <span className="mb-val">{t("pr_t3_time")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_retainer")}</span>
                <span className="mb-val">{t("pr_t3_retainer")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">{t("pr_commitment")}</span>
                <span className="mb-val">{t("pr_t3_commit")}</span>
              </div>
              <div className="mb-row">
                <span className="mb-lbl">&nbsp;</span>
                <span className="mb-val" style={{ color: "var(--gold-3)", fontStyle: "italic" }}>{t("pr_invitation")}</span>
              </div>
            </div>
            <div className="tier-cta">
              <a
                href={whatsappUrl(WHATSAPP_MESSAGES.domination)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {t("pr_t3_cta")}
              </a>
            </div>
            <p className="tier-best">{t("pr_t3_best")}</p>
          </div>
        </div>

        <p style={{ textAlign: "center", fontStyle: "italic", fontSize: 14, color: "var(--slate-2)", marginTop: 40, maxWidth: 600, marginInline: "auto", lineHeight: 1.6 }}>
          {t("pr_justification")}
        </p>

        {/* Payment block */}
        <div className="payment-block">
          <h3>
            {t("pay_h_pre")}
            <em>{t("pay_h_em")}</em>
          </h3>
          <p>{t("pay_p")}</p>
          <div className="payment-flow">
            <div className="payment-step">
              <div className="ps-num">50%</div>
              <div className="ps-lbl">{t("pay_s1_lbl")}</div>
              <div className="ps-sub">{t("pay_s1_sub")}</div>
            </div>
            <div className="payment-arrow">→</div>
            <div className="payment-step">
              <div className="ps-num">30%</div>
              <div className="ps-lbl">{t("pay_s2_lbl")}</div>
              <div className="ps-sub">{t("pay_s2_sub")}</div>
            </div>
            <div className="payment-arrow">→</div>
            <div className="payment-step outcome">
              <div className="ps-num">20%</div>
              <div className="ps-lbl">{t("pay_s3_lbl")}</div>
              <div className="ps-sub">{t("pay_s3_sub")}</div>
            </div>
          </div>
        </div>

        {/* Redirect quote */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <blockquote className="redirect-quote">{t("redirect_q")}</blockquote>
        </div>
      </div>
    </section>
  );
}
