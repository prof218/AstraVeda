import type { Metadata } from "next";
import { LegalPage } from "@/components/common/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How personal and birth details are handled.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      crumb="Privacy Policy"
      sections={[
        { h: "What we collect", p: "Only what you choose to send — your name, birth details and question — when you contact Mahender Singh on WhatsApp, by phone or by email." },
        { h: "How it is used", p: "Solely to prepare and give your consultation." },
        { h: "Confidentiality", p: "Your details and questions are kept strictly private and never sold or shared, except where the law requires." },
        { h: "This website", p: "The booking form does not store your data. It simply opens WhatsApp or your email app with your message ready to send." },
        { h: "Contact", p: "Privacy questions: contactmsastrologer@gmail.com or WhatsApp +91-9205573935." },
      ]}
    />
  );
}
