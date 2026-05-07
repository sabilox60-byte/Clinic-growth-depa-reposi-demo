import type { Metadata } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

export const metadata: Metadata = {
  title: "Refund Policy — Clinic Growth Department",
};

export default function RefundPage() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main style={{ paddingTop: 80, paddingBottom: 120 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ marginBottom: 48 }}>
            <div className="overline" style={{ margin: "0 0 16px" }}>Legal</div>
            <h1 className="serif-h1" style={{ fontSize: 40, marginBottom: 8 }}>Refund Policy</h1>
            <p style={{ fontSize: 14, color: "var(--slate-3)" }}>Effective date: 7 May 2026</p>
          </div>

          <div className="legal-body">
            <p>
              This Refund Policy applies to all services provided by{" "}
              <strong>CLINIC GROWTH DEPARTEMENT LTD</strong> (company number{" "}
              <strong>17201670</strong>), registered in England and Wales.
            </p>

            <h2>1. Our commitment</h2>
            <p>
              We structure our payments to align with your outcomes. The final 20% of any project
              is only due after we deliver the first 10 tracked bookings to your clinic. This
              means we carry delivery risk — not you.
            </p>

            <h2>2. Upfront deposit (50%)</h2>
            <p>
              The 50% upfront deposit is <strong>non-refundable</strong> once work has commenced.
              This covers discovery, strategy, design research, and the initial build phase —
              work that is irreversibly invested into your project.
            </p>
            <p>
              If you cancel before any work has begun (within 48 hours of signing), a full refund
              of the deposit will be issued within 5–10 business days.
            </p>

            <h2>3. Mid-project payment (30%)</h2>
            <p>
              The 30% payment due on launch is non-refundable once the deliverable has gone live
              or been handed over, as the work is complete at that stage.
            </p>

            <h2>4. Outcome payment (20%)</h2>
            <p>
              The final 20% is only payable after we deliver 10 verified tracked bookings. If we
              do not deliver within the agreed timeframe (90 days for Sprint, 120 days for Growth),
              this payment is automatically waived — no request needed.
            </p>

            <h2>5. Monthly retainer payments</h2>
            <p>
              Monthly retainer fees are non-refundable once the month has commenced. You may
              cancel a retainer with 30 days written notice. No refunds are issued for partial
              months following cancellation notice.
            </p>

            <h2>6. Disputes</h2>
            <p>
              If you believe a refund is warranted outside the above terms, contact us within 14
              days of the disputed charge. We will review the case within 5 business days and
              respond with a decision.
            </p>
            <p>
              We aim to resolve all disputes fairly and without escalation. If a resolution cannot
              be reached, the matter shall be referred to the courts of England and Wales in
              accordance with our Terms of Service.
            </p>

            <h2>7. How to request a refund</h2>
            <p>
              Email us at{" "}
              <a href="mailto:hello@clinic-growth-department.com">
                hello@clinic-growth-department.com
              </a>{" "}
              with the subject line "Refund Request — [Your Clinic Name]" and include:
            </p>
            <ul>
              <li>Your full name and clinic name</li>
              <li>Invoice number or payment reference</li>
              <li>Reason for the request</li>
            </ul>
            <p>
              Approved refunds are processed within 5–10 business days to the original payment
              method.
            </p>

            <h2>8. Contact</h2>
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
