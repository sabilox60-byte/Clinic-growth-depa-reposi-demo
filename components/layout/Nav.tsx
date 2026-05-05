"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { whatsappUrl, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function Nav() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = [
    { id: "services",     label: t("nav_services"),  href: `/${locale}/services` },
    { id: "pricing",      label: t("nav_pricing"),   href: `/${locale}/services#pricing` },
    { id: "case-studies", label: t("nav_case"),      href: `/${locale}/case-studies` },
    { id: "about",        label: t("nav_about"),     href: `/${locale}/about` },
    { id: "contact",      label: t("nav_contact"),   href: `/${locale}/contact` },
  ];

  const switchLocale = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
    setMenuOpen(false);
  };

  const isActive = (href: string) =>
    pathname.startsWith(href.split("#")[0]) && href !== `/${locale}`;

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: scrolled || menuOpen ? "rgba(248,246,240,0.96)" : "var(--cream-1)",
          backdropFilter: scrolled || menuOpen ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid var(--border-default)" : "1px solid transparent",
          transition: "background 200ms var(--ease), border-color 200ms var(--ease)",
        }}
      >
        <div
          className="container"
          style={{
            height: "var(--nav-height)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <a href={`/${locale}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, border: "none", flexShrink: 0 }}>
            <Image
              src="/logo-mono.png"
              alt="CGD"
              width={36}
              height={36}
              style={{ height: 32, width: "auto" }}
            />
            <span
              className="nav-wordmark"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 16,
                fontWeight: 400,
                letterSpacing: "-0.4px",
                lineHeight: 1.05,
                color: "var(--navy-1)",
              }}
            >
              Clinic Growth<br />Department
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="nav-links" style={{ display: "flex", gap: 28 }}>
            {links.map((l) => (
              <a
                key={l.id}
                href={l.href}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: 14,
                  fontWeight: 500,
                  color: isActive(l.href) ? "var(--navy-1)" : "var(--slate-1)",
                  transition: "color 120ms var(--ease)",
                  border: "none",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--navy-1)")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive(l.href) ? "var(--navy-1)" : "var(--slate-1)")
                }
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {/* Locale toggle — always visible */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 999,
                border: "1px solid var(--border-default)",
                overflow: "hidden",
                fontSize: 11,
                letterSpacing: "0.06em",
                fontWeight: 500,
              }}
            >
              {["en", "ar"].map((l) => (
                <button
                  key={l}
                  onClick={() => switchLocale(l)}
                  style={{
                    padding: "5px 11px",
                    border: "none",
                    cursor: "pointer",
                    background: locale === l ? "var(--navy-1)" : "transparent",
                    color: locale === l ? "var(--cream-1)" : "var(--slate-2)",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-sans)",
                    fontWeight: 500,
                    transition: "all 120ms var(--ease)",
                  }}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Desktop CTA */}
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary btn--sm nav-cta"
              style={{ border: "none" }}
            >
              {t("nav_book")}
            </a>

            {/* Hamburger — mobile only */}
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "6px",
                color: "var(--navy-1)",
                flexShrink: 0,
              }}
            >
              {menuOpen ? (
                /* X */
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M4 4l14 14M18 4L4 18" />
                </svg>
              ) : (
                /* Hamburger */
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M3 6h16M3 11h16M3 16h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            top: "var(--nav-height)",
            zIndex: 39,
            background: "var(--cream-1)",
            display: "flex",
            flexDirection: "column",
            padding: "32px 24px 40px",
            gap: 0,
            overflowY: "auto",
          }}
        >
          <nav style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {links.map((l) => (
              <a
                key={l.id}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 28,
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  color: isActive(l.href) ? "var(--gold-3)" : "var(--navy-1)",
                  border: "none",
                  borderBottom: "1px solid var(--border-subtle)",
                  padding: "20px 0",
                  lineHeight: 1.1,
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.bookAudit)}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
              style={{ justifyContent: "center" }}
              onClick={() => setMenuOpen(false)}
            >
              {t("cta_book_audit")}
            </a>
            <p style={{ fontSize: 12, color: "var(--slate-3)", margin: 0, letterSpacing: "0.04em", textAlign: "center" }}>
              {t("availability")}
            </p>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
          .nav-cta  { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        @media (max-width: 420px) {
          .nav-wordmark { display: none; }
        }
      `}</style>
    </>
  );
}
