import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Terms of Service — Clinic Growth Department",
};

export default function TermsPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main style={{ paddingTop: 80, paddingBottom: 120 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 48 }}>
            <div className="overline" style={{ margin: "0 0 16px" }}>Legal</div>
            <h1 className="serif-h1" style={{ fontSize: 40, marginBottom: 8 }}>Terms of Service</h1>
            <p style={{ fontSize: 14, color: "var(--slate-3)" }}>Effective date: 7 May 2026</p>
          </div>

          <div className="legal-body">
            <p>
              These Terms of Service govern your engagement with{" "}
              <strong>CLINIC GROWTH DEPARTEMENT LTD</strong> (company number{" "}
              <strong>17201670</strong>), registered in England and Wales at 71-75 Shelton Street,
              Covent Garden, London, WC2H 9JQ, United Kingdom.
            </p>
            <p>
              By engaging our services or signing a service agreement, you agree to these terms.
            </p>

            <h2>1. Services</h2>
            <p>
              We provide B2B digital marketing services to aesthetic clinics, including but not
              limited to: SEO strategy and execution, website design and development, social media
              content strategy, WhatsApp booking automation, and analytics reporting.
            </p>
            <p>
              The specific scope, deliverables, and timeline for each engagement are defined in a
              separate Service Agreement or Statement of Work signed by both parties.
            </p>

            <h2>2. Payment terms</h2>
            <p>Our standard payment structure is as follows:</p>
            <ul>
              <li><strong>50% upfront</strong> — due upon signing the Service Agreement. Work begins upon receipt.</li>
              <li><strong>30% on launch</strong> — due when the primary deliverable (website, system, or phase) goes live.</li>
              <li><strong>20% on outcome</strong> — due upon delivery of the first 10 tracked, verified bookings attributable to our work.</li>
            </ul>
            <p>
              For retainer engagements (Growth and Domination tiers), the monthly retainer is due
              on the 1st of each month by bank transfer or Stripe payment link.
            </p>
            <p>
              Invoices unpaid after 14 days incur a 1.5% monthly late fee. We reserve the right
              to suspend services on accounts overdue by more than 30 days.
            </p>

            <h2>3. Client obligations</h2>
            <p>You agree to:</p>
            <ul>
              <li>Provide accurate clinic information, brand assets, and access credentials required for delivery</li>
              <li>Respond to requests for feedback or approvals within 5 business days</li>
              <li>Ensure all content, images, and claims you provide are accurate and legally compliant in your jurisdiction</li>
              <li>Not engage a competing agency for the same service scope during an active retainer without written notice</li>
            </ul>

            <h2>4. Intellectual property</h2>
            <p>
              Upon receipt of full payment, all deliverables created specifically for your clinic
              become your property. We retain the right to reference the engagement in our
              portfolio and case studies (anonymised or named, with your prior consent).
            </p>
            <p>
              We retain ownership of our methodologies, templates, frameworks, and any proprietary
              tools or systems used to deliver the work.
            </p>

            <h2>5. Confidentiality</h2>
            <p>
              Both parties agree to keep confidential any non-public business information shared
              during the engagement. This obligation survives termination of the agreement for a
              period of 3 years.
            </p>

            <h2>6. Outcome guarantee</h2>
            <p>
              The 20% outcome payment milestone is tied to the delivery of 10 tracked bookings.
              "Tracked booking" means a confirmed patient appointment where the source is
              attributable to a CGD-managed channel via UTM tracking, WhatsApp deep links, or
              agreed analytics methodology.
            </p>
            <p>
              If 10 tracked bookings are not delivered within 90 days of launch (Sprint) or 120
              days (Growth), the 20% final payment is waived. This is the limit of our outcome
              guarantee.
            </p>

            <h2>7. Limitation of liability</h2>
            <p>
              Our total liability for any claim arising from our services is limited to the total
              fees paid by you in the preceding 3 months. We are not liable for indirect,
              consequential, or speculative losses including lost revenue, lost profit, or
              reputational damage.
            </p>

            <h2>8. Termination</h2>
            <p>
              Either party may terminate a retainer engagement with 30 days written notice. The
              Sprint tier is non-refundable once work has commenced. Termination does not affect
              any payment obligations already due.
            </p>

            <h2>9. Governing law</h2>
            <p>
              These Terms are governed by the laws of <strong>England and Wales</strong>. Any
              disputes shall be subject to the exclusive jurisdiction of the courts of England
              and Wales.
            </p>

            <h2>10. Contact</h2>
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
