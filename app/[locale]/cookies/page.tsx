import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Cookie Policy — Clinic Growth Department",
};

export default function CookiesPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main style={{ paddingTop: 80, paddingBottom: 120 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 48 }}>
            <div className="overline" style={{ margin: "0 0 16px" }}>Legal</div>
            <h1 className="serif-h1" style={{ fontSize: 40, marginBottom: 8 }}>Cookie Policy</h1>
            <p style={{ fontSize: 14, color: "var(--slate-3)" }}>Effective date: 7 May 2026</p>
          </div>

          <div className="legal-body">
            <p>
              This Cookie Policy explains how <strong>CLINIC GROWTH DEPARTEMENT LTD</strong>{" "}
              (company number <strong>17201670</strong>) uses cookies and similar technologies on
              this website.
            </p>

            <h2>1. What are cookies?</h2>
            <p>
              Cookies are small text files placed on your device when you visit a website. They
              allow the site to remember your preferences and understand how you interact with
              content.
            </p>

            <h2>2. Cookies we use</h2>

            <h3>Strictly necessary cookies</h3>
            <p>
              These are required for the website to function. They cannot be disabled. They
              include session management and security tokens.
            </p>

            <h3>Analytics cookies</h3>
            <p>
              We use anonymised analytics to understand how visitors use our site (pages visited,
              time on site, traffic sources). This data is aggregated and never linked to
              individual identities.
            </p>

            <h3>Preference cookies</h3>
            <p>
              We store your language preference (English or Arabic) so the site remembers your
              choice on future visits.
            </p>

            <h2>3. Third-party cookies</h2>
            <p>
              We do not embed third-party advertising or tracking pixels. If we use Google
              Analytics or a similar tool, it operates under its own privacy terms and we have
              enabled IP anonymisation.
            </p>

            <h2>4. Managing cookies</h2>
            <p>
              You can control cookies through your browser settings. Disabling cookies may affect
              site functionality (such as language preference not being retained).
            </p>
            <p>Browser cookie guides:</p>
            <ul>
              <li>Chrome: Settings → Privacy and Security → Cookies</li>
              <li>Safari: Preferences → Privacy</li>
              <li>Firefox: Options → Privacy &amp; Security</li>
              <li>Edge: Settings → Privacy, search, and services</li>
            </ul>

            <h2>5. Changes to this policy</h2>
            <p>
              We may update this Cookie Policy. The effective date above reflects the latest
              version. Continued use of the website constitutes acceptance.
            </p>

            <h2>6. Contact</h2>
            <p>
              CLINIC GROWTH DEPARTEMENT LTD<br />
              71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom<br />
              Company number: 17201670<br />
              Email: <a href="mailto:hello@clinic-growth-department.com">hello@clinic-growth-department.com</a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
