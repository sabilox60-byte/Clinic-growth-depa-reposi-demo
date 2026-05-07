import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Privacy Policy — Clinic Growth Department",
};

export default function PrivacyPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main style={{ paddingTop: 80, paddingBottom: 120 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 48 }}>
            <div className="overline" style={{ margin: "0 0 16px" }}>Legal</div>
            <h1 className="serif-h1" style={{ fontSize: 40, marginBottom: 8 }}>Privacy Policy</h1>
            <p style={{ fontSize: 14, color: "var(--slate-3)" }}>Effective date: 7 May 2026</p>
          </div>

          <div className="legal-body">
            <p>
              This Privacy Policy explains how <strong>CLINIC GROWTH DEPARTEMENT LTD</strong>{" "}
              (company number <strong>17201670</strong>), registered at 71-75 Shelton Street,
              Covent Garden, London, WC2H 9JQ, United Kingdom, collects, uses, and protects your
              personal data when you use our website or engage our services.
            </p>

            <h2>1. Who we are</h2>
            <p>
              We are CLINIC GROWTH DEPARTEMENT LTD, a B2B digital marketing agency registered in
              England and Wales. We provide SEO, website development, social media strategy, and
              booking automation services to aesthetic clinics in the GCC region.
            </p>
            <p>Contact: <a href="mailto:hello@clinic-growth-department.com">hello@clinic-growth-department.com</a></p>

            <h2>2. What data we collect</h2>
            <p>We may collect the following personal data:</p>
            <ul>
              <li>Name and job title</li>
              <li>Email address and phone number (including WhatsApp)</li>
              <li>Clinic name and location</li>
              <li>IP address and browser information (via analytics)</li>
              <li>Communication history (emails, WhatsApp messages)</li>
            </ul>

            <h2>3. How we collect data</h2>
            <p>We collect data when you:</p>
            <ul>
              <li>Contact us via the website contact form or WhatsApp</li>
              <li>Book a consultation or audit call</li>
              <li>Enter into a service agreement with us</li>
              <li>Visit our website (automatically via cookies)</li>
            </ul>

            <h2>4. How we use your data</h2>
            <p>We use your personal data to:</p>
            <ul>
              <li>Respond to your enquiries and provide our services</li>
              <li>Send you service updates, reports, and invoices</li>
              <li>Improve our website and marketing</li>
              <li>Comply with legal obligations</li>
            </ul>
            <p>
              Our legal basis for processing is <strong>legitimate interests</strong> (responding
              to business enquiries) and <strong>contract performance</strong> (delivering services
              you have engaged us for).
            </p>

            <h2>5. Data sharing</h2>
            <p>
              We do not sell your personal data. We may share it with trusted third-party service
              providers (e.g. email platforms, analytics tools, payment processors) solely to
              deliver our services. All processors are contractually bound to handle data securely.
            </p>

            <h2>6. Data retention</h2>
            <p>
              We retain client data for up to 7 years after the end of a service relationship, in
              line with UK accounting and legal requirements. Enquiry data from non-clients is
              deleted within 12 months if no engagement follows.
            </p>

            <h2>7. Your rights</h2>
            <p>Under UK GDPR you have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request erasure of your data</li>
              <li>Object to processing or request restriction</li>
              <li>Lodge a complaint with the ICO (ico.org.uk)</li>
            </ul>
            <p>
              To exercise any right, email:{" "}
              <a href="mailto:hello@clinic-growth-department.com">hello@clinic-growth-department.com</a>
            </p>

            <h2>8. Cookies</h2>
            <p>
              We use cookies for analytics and site functionality. See our{" "}
              <a href="/en/cookies">Cookie Policy</a> for full details.
            </p>

            <h2>9. Security</h2>
            <p>
              We implement appropriate technical and organisational measures to protect your
              personal data against unauthorised access, loss, or disclosure.
            </p>

            <h2>10. Changes to this policy</h2>
            <p>
              We may update this policy from time to time. The effective date at the top of this
              page will reflect the latest version. Continued use of our services constitutes
              acceptance of the updated policy.
            </p>

            <h2>11. Contact</h2>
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
