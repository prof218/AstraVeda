import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for using the website and consultation services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      crumb="Terms & Conditions"
      sections={[
        { h: "Nature of guidance", p: "Astrology offers perspective and guidance. It is not a substitute for medical, legal or financial advice, and no outcome is guaranteed." },
        { h: "Consultations", p: "Phone consultations are booked on WhatsApp or by email. Time and payment are confirmed directly with Mahender Singh." },
        { h: "Fees", p: "Ask 1 Question (10 min): INR 1,100. Phone Consultation (30 min): INR 2,100. Email Consultation (up to 3 questions, reply in 7–10 days): INR 1,100." },
        { h: "Remedies", p: "Remedies are suggestions based on experience. Gemstones are recommended only when suitable and are never required." },
      ]}
    />
  );
}
