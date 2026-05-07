"use client";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href={`/${locale}`} style={{ display: "inline-flex", border: "none" }}>
              <Image
                src="/logo-mono.png"
                alt="Clinic Growth Department"
                width={160}
                height={56}
                style={{ height: 56, width: "auto" }}
              />
            </a>
            <p style={{ marginTop: 16, fontSize: 14, color: "rgba(248,246,240,0.72)", maxWidth: 320, lineHeight: 1.55, margin: "16px 0 0" }}>
              {t("ft_tag")}
            </p>
            <p style={{ marginTop: 12, fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: 14, color: "var(--gold-2)", letterSpacing: "-0.012em" }}>
              {t("ft_built")}
            </p>
          </div>

          <div>
            <h5>{t("ft_services")}</h5>
            <ul>
              <li><a href={`/${locale}/services#search`}>{t("ft_s1")}</a></li>
              <li><a href={`/${locale}/services#trust`}>{t("ft_s2")}</a></li>
              <li><a href={`/${locale}/services#booking`}>{t("ft_s3")}</a></li>
            </ul>
          </div>

          <div>
            <h5>{t("ft_company")}</h5>
            <ul>
              <li><a href={`/${locale}/about`}>{t("ft_about")}</a></li>
              <li><a href={`/${locale}/case-studies`}>{t("ft_case")}</a></li>
              <li><a href={`/${locale}/contact`}>{t("ft_contact")}</a></li>
            </ul>
          </div>

          <div>
            <h5>{t("ft_connect")}</h5>
            <ul>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noreferrer">
                  {t("ft_wa")}
                </a>
              </li>
              <li>
                <a href="mailto:hello@clinic-growth-department.com">
                  hello@clinic-growth-department.com
                </a>
              </li>
              <li><a href="#">{t("ft_ig")}</a></li>
              <li><a href="#">{t("ft_li")}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-fine">
          <span>© 2026 Clinic Growth Department · Operated by CLINIC GROWTH DEPARTEMENT LTD · Company No. 17201670 · Registered in England &amp; Wales</span>
          <div className="footer-fine-links">
            <a href={`/${locale}/privacy`}>{t("ft_priv")}</a>
            <a href={`/${locale}/terms`}>{t("ft_terms")}</a>
            <a href={`/${locale}/cookies`}>Cookies</a>
            <a href={`/${locale}/refund`}>Refunds</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
